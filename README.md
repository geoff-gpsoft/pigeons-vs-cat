# Pigeons vs Cat: Trafalgar Square

A WebXR game for Meta Quest (and desktop browsers). Play as a pigeon flapping your arms
to fly around a low-poly Trafalgar Square, eating crumbs and dodging a stalking cat, or play
as the cat and pounce on the flock. Last pigeon standing wins.

## Play

Open the GitHub Pages URL for this repository in the Quest browser and press **Enter VR**.
On a desktop browser, press **Play on desktop**.

### Pigeon

| Action | VR | Desktop |
|---|---|---|
| Flap | Swing both arms down: a couple of strokes gets you up and going. A natural stroke flies forward; tilt your hands well back to hover or fly backward. Stroke harder on one side to bank. | Space. Hold S for a backward stroke, X to hover, A/D to bank |
| Steer | Once you have airspeed you fly where you look: turn your head, look up to climb, down to dive | Mouse |
| Glide | Arms out: a gentle sink, you fly where you look. Look down to dive for speed, up to trade speed for height. Drop a hand to bank that way, and the turn holds while you hold it. Flap now and then to keep height. | Hold Shift; A/D bank |
| Free look | Right stick (airborne it never changes course) | Hold right mouse button |
| Hop | Push the left stick: one push, one hop. Flick the right stick for a hop-turn. Pigeons are not built for walking | WASD, one press per hop |
| Peck | Look down at the crumb and pull the right trigger. A peck only works while your head is down, so while you eat you cannot watch the square: flocks need a lookout. Three crumbs fill the poop meter | Look down and press F |
| Bombs away | Left trigger or X/A | Left click or E |

You can land on everything: fountain rims, lamp tops, the lions, Nelson's hat, benches, window ledges, roofs.
Fountain water will not hold you. Flying into a wall costs you your airspeed. While a bomb is ready you see its
predicted path and landing ring; once it's away, a bomb cam window rides down with it and holds on the splat. A direct hit stuns the cat and scores a bonus.

### Cat

In VR your hands are paws, Gorilla Tag style. There is no stick movement.

| Action | VR |
|---|---|
| Run | Push the ground behind you with a paw; alternate paws. Slow strokes stalk |
| Leap | Shove the ground down hard with both paws and let go; the launch follows your stroke, so push back and down to leap forward |
| Climb | Grab a wall, a lamp post, a column or a ledge and drag down. Push a ledge away from you to pull yourself over it |
| Catch | Swipe a pigeon with a paw, or land on it |
| Turn | Right stick snaps 30° |

Holding on to walls and poles drains grip (the meter on the HUD). The ground and ledge tops are free. Grip comes back on
solid ground. Every perch the pigeons use can be reached with practice.

| Action | Desktop |
|---|---|
| Run / stalk | WASD, hold Shift to stalk |
| Charge and leap | Hold Space, release; look up to leap high, flat to leap far |
| Quick pounce | Click |
| Wall kick | Space or click while clawed onto a wall |
| Climb a post | Walk into a lamp post or column, W to shimmy, Space to leap off |

On desktop the cat keeps its momentum, claws a short wall-run up any wall it meets in the air and mantles onto ledges
within reach. Only the column shaft is too smooth to climb on desktop.

## Play together

On the start card, type a name, press **Host a room** and send friends the 4-letter code. They type it and press **Join**. Everyone picks a role on their own card (one cat per room: the host's choice wins, then first come), presses **Enter VR and wait** or **Wait on desktop**, and the host starts the round. Joining a round already running puts you in as a pigeon. Tick **Voice chat** to talk: you hear the players near you, from the direction they are in, and nobody beyond about 45 m.

The host's browser runs the world and relays state over WebRTC, so the only server work is pairing browsers up and, for players whose networks will not connect directly, relaying their packets. Out of the box the page uses the public PeerJS signalling service with no relay, which is fine for friends on ordinary home networks. For anything more, deploy your own server: `server/` holds a Node signalling server that also serves the game and mints credentials for a coturn relay, with a Docker Compose file that runs it behind HTTPS. See [server/README.md](server/README.md). Once it is up, play from the server's own address, or keep playing from GitHub Pages and set `<meta name="pvc-server" content="https://your.domain">` in `index.html`. Open the game with `?relay=1` to force every connection through the relay and prove it works. Use the GitHub Pages link or your server for multiplayer: the microphone and the signalling socket are not available inside the claude.ai artifact frame.

## Meta Horizon Store

The game ships to the Store as an immersive Progressive Web App: a signed Android package that wraps this site. The repo already has the pieces the packager needs: `manifest.webmanifest`, `sw.js`, the icons, and an asset-links template. Launched from its icon, the installed app goes straight into VR with your last role, and after each round a menu in the headset offers the next one (A plays again, B swaps roles, X or Y leaves VR).

1. Create a verified developer organisation at developers.meta.com and an app of type Meta Horizon Store.
2. Package the site (Node 18 or later):
   ```
   npm i -g @meta-quest/bubblewrap-cli
   bubblewrap init --manifest https://geoff-gpsoft.github.io/pigeons-vs-cat/manifest.webmanifest --metaquest
   bubblewrap build
   bubblewrap fingerprint list
   ```
   Choose the immersive app mode when asked. Keep the signing key it creates: every update must be signed with it.
3. Put the SHA-256 fingerprint from the last command, and the package name you chose, into `.well-known/assetlinks.json`, and serve that file at the root of the origin: `https://geoff-gpsoft.github.io/.well-known/assetlinks.json`. A project site cannot serve the origin root, so either create a repository named `geoff-gpsoft.github.io` holding just that file, or give this repo a custom domain. An immersive PWA refuses to launch until this check passes.
4. Upload the APK from `bubblewrap build` in the Developer Dashboard (or with `ovr-platform-util`) to an ALPHA channel, install it on the headset from the Store's library, and play a round.
5. Fill in the store listing, age rating, and a privacy policy that covers the microphone (voice chat is sent peer to peer and never stored), pass the Virtual Reality Checks in the dashboard, then submit to the STORE channel.

Gameplay updates ship by pushing to this site; only a change to icons, permissions or the manifest needs a new package. Before submitting, deploy the server in `server/` and point the page at it with the `pvc-server` meta tag, so multiplayer works from the arbitrary networks reviewers test on.

## Develop

Everything is in `index.html`: one unbundled ES module using Three.js from a CDN.
Serve the folder with any static server (for example `python3 -m http.server`) and open it.
WebXR needs HTTPS or `localhost`.

`window.__pvc` exposes the game state, rig, camera and config for debugging in the console.
Set `__pvc.CFG.timeScale = 4` to run the simulation faster.

## Roadmap

- [x] Single-player prototype: square, flight, AI flock, AI cat, both roles, round loop
- [x] Landable scenery, perching flock, stroke-based flight, gaze steering, free look
- [x] Poop meter, bombsight and trajectory preview, splats, cat stun
- [x] Cat parkour: momentum, charged leaps, wall-runs, mantles, wall kicks, pole climbing on a grip budget
- [x] VR cat: Gorilla Tag paw locomotion, climbing by grabbing, paw-swipe catches
- [x] AI cat climbs walls and posts, leaps onto perches, gives up on what it cannot reach
- [x] A crowd of people who stroll, jog, sit on the benches and chat; they block pigeons' line of sight, and the cat stalks in behind them
- [x] Pecking: look down at a crumb and pull the trigger (or F); it only works with your head down
- [x] Easier flight: fewer, stronger flaps, a real glide with dives, pull-ups and hand-banking that carves a turn
- [x] Tuner mode: teaches the game your own moves. It asks for the controller motion you feel should mean each action (flap, forward, hover and backward strokes, wings in, glide, bank left and right; for the cat, where the ground is, a run push and a leap slam), derives the thresholds from the recording, plays the move back live so you can feel it, and keeps what you accept in the browser for every later round
- [x] Training mode: a step-by-step course for each role (take off, climb, forward flight, glide, carve, bank left and right, dive, pull up, hover, fly backward, perch, hop, peck; walk, run, stalk, leap, jump onto things, climb, get up high, catch) with live flight numbers on the HUD
- [x] Proper pigeon, cat and people models: smooth painted bodies, six feral plumages with wing bars and neck sheen, wings that fold along the flank, a tabby cat with a walking gait, crouch, leap stretch, swishing tail and ears that flatten
- [x] People with faces, hair, hats, beards, scarves and backpacks in different heights and builds; proper walk and jog cycles, elbows, hands in laps when sitting
- [x] Multiplayer: host a room, friends join with a 4-letter code. The host's browser is the server: it runs the flock, the cat when nobody plays it, the people and the clock, and relays everyone's creature over WebRTC. One cat per room, any number of pigeons, join a round in progress, caught pigeons fly on as ghosts, players who leave hand their creature to the AI
- [x] Proximity voice chat: each voice plays from that player's creature with distance falloff and direction
- [x] Self-hosted server: PeerJS signalling, the game, and short-lived TURN credentials in one Node process, coturn relay and Caddy HTTPS in Docker Compose; the page finds it by URL parameter, meta tag or its own origin
- [ ] Cosmetics
