// Pigeons vs Cat server. Three jobs: the PeerJS handshake at /pvc (browsers find each other here, then talk directly), the game
// itself at / (so one deploy is the whole thing), and /turn, which hands out short-lived credentials for the coturn relay so
// players behind strict NATs can still connect. The TURN secret never reaches the page: only an HMAC of a timestamped user name.
'use strict';
const express = require('express'), { ExpressPeerServer } = require('peer'), crypto = require('crypto'), path = require('path');
const PORT = +(process.env.PORT || 9000);
const TURN_HOST = process.env.TURN_HOST || '';          // public host name or IP of the coturn server; empty = STUN only
const TURN_SECRET = process.env.TURN_SECRET || '';      // the same static-auth-secret coturn runs with
const TURN_PORT = +(process.env.TURN_PORT || 3478);
const TURN_TLS_PORT = +(process.env.TURN_TLS_PORT || 0); // 5349 if coturn has a certificate; 0 = none
const TURN_TTL = +(process.env.TURN_TTL || 12 * 3600);  // seconds a credential stays valid
// STATIC_DIR serves another folder as the game (the repo root by default)
const STUN = ['stun:stun.l.google.com:19302'];
const BAD_ID = /[^A-Za-z0-9_-]/;

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => { res.set('Access-Control-Allow-Origin', '*'); res.set('Access-Control-Allow-Methods', 'GET'); next(); });   // the page may live on GitHub Pages
app.get('/turn', (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (!TURN_HOST || !TURN_SECRET) return res.json({ iceServers: [{ urls: STUN }], relay: false });
  const username = `${Math.floor(Date.now() / 1000) + TURN_TTL}:pvc`;
  const credential = crypto.createHmac('sha1', TURN_SECRET).update(username).digest('base64');
  const urls = [`turn:${TURN_HOST}:${TURN_PORT}?transport=udp`, `turn:${TURN_HOST}:${TURN_PORT}?transport=tcp`];
  if (TURN_TLS_PORT) urls.push(`turns:${TURN_HOST}:${TURN_TLS_PORT}?transport=tcp`);
  res.json({ iceServers: [{ urls: [`stun:${TURN_HOST}:${TURN_PORT}`, ...STUN] }, { urls, username, credential }], relay: true, ttl: TURN_TTL });
});
app.get('/healthz', (req, res) => res.json({ ok: true, relay: !!(TURN_HOST && TURN_SECRET), rooms: rooms.size }));
app.use(express.static(process.env.STATIC_DIR || path.join(__dirname, '..'), { extensions: ['html'], index: 'index.html', dotfiles: 'allow', setHeaders: (res, p) => { if (p.endsWith('index.html') || p.endsWith('sw.js')) res.set('Cache-Control', 'no-cache'); } }));

const server = app.listen(PORT, () => console.log(`pigeons-vs-cat server on :${PORT}  relay: ${TURN_HOST && TURN_SECRET ? TURN_HOST : 'none (STUN only)'}`));
const peers = ExpressPeerServer(server, { path: '/', proxied: true, allow_discovery: false, alive_timeout: 60000, concurrent_limit: 500 });
const rooms = new Map();   // room code → host peer id, for the health check and a tidy log
peers.on('connection', c => { const id = c.getId(); if (BAD_ID.test(id)) return c.getSocket()?.close(); const m = id.match(/^pvc-([A-Z0-9]{4})-h$/); if (m) { rooms.set(m[1], id); console.log(`room ${m[1]} opened (${rooms.size} open)`); } });
peers.on('disconnect', c => { const m = c.getId().match(/^pvc-([A-Z0-9]{4})-h$/); if (m) { rooms.delete(m[1]); console.log(`room ${m[1]} closed (${rooms.size} open)`); } });
app.use('/pvc', peers);
