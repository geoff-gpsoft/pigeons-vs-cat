# Pigeons vs Cat: your own server

One Node process does the PeerJS handshake at `/pvc`, serves the game at `/`, and hands out short-lived TURN credentials at
`/turn`. Next to it, coturn relays traffic for players whose networks will not connect directly, and Caddy puts HTTPS in front.

## Run locally

```
cd server && npm install && npm start
```
Open http://localhost:9000/ in two browsers, host a room in one and join from the other. Without `TURN_HOST` and
`TURN_SECRET` the server hands out STUN only, which is fine on a LAN.

## Deploy on a VPS

Any small Linux VM with Docker works (Hetzner, DigitalOcean, Linode, Fly machines; 1 vCPU and 1 GB is plenty).

1. Point a DNS A record, say `pvc.example.com`, at the server.
2. Open these ports in the provider firewall: 80 and 443 TCP, 3478 TCP and UDP, 49160 to 49200 UDP.
3. On the server: `git clone https://github.com/geoff-gpsoft/pigeons-vs-cat && cd pigeons-vs-cat/server`
4. `cp .env.example .env` and fill it in: the domain, `TURN_HOST` (the same domain), a long random `TURN_SECRET`
   (`openssl rand -hex 32`), and `PUBLIC_IP` only on clouds that hide the VM's public address behind NAT.
5. `docker compose up -d`. Caddy fetches a certificate on first start. `curl https://pvc.example.com/healthz` should answer
   `{"ok":true,"relay":true,...}` and `https://pvc.example.com/turn` should list `turn:` URLs with a username and credential.
6. Tell the game where the server is. Either play from the server itself (`https://pvc.example.com/`), or keep playing from
   GitHub Pages and set the meta tag in `index.html` at the repo root:
   `<meta name="pvc-server" content="https://pvc.example.com">`, then push. The page tries, in order: a `?peer=` URL
   parameter, that meta tag, its own origin, and finally the public PeerJS cloud with no relay.

To check that the relay really works, open the game with `?relay=1` on two devices: that forces every connection through
coturn, so a round that works that way will work from anywhere.

Updating: `git pull && docker compose up -d --build`.

## How the relay credentials work

coturn runs with `--use-auth-secret`. The game server builds a user name of the form `<expiry unix time>:pvc`, signs it with
the shared secret (HMAC-SHA1, base64) and returns both as the TURN username and credential. coturn recomputes the signature,
so the secret never leaves the servers and a leaked credential stops working after `TURN_TTL` seconds (12 hours by default).
