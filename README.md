# Pigeons vs Cat: Trafalgar Square

A WebXR game for Meta Quest (and desktop browsers). Play as a pigeon flapping your arms
to fly around a low-poly Trafalgar Square, eating crumbs and dodging a stalking cat, or play
as the cat and pounce on the flock. Last pigeon standing wins.

## Play

Open the GitHub Pages URL for this repository in the Quest browser and press **Enter VR**.
On a desktop browser, press **Play on desktop**.

| Role   | VR                                                                 | Desktop                                              |
|--------|--------------------------------------------------------------------|------------------------------------------------------|
| Pigeon | Swing both arms down to flap, hold arms out wide to glide, left stick walks, right stick turns | Space flap, hold Shift to glide, WASD walk, mouse look |
| Cat    | Left stick prowls (slow = stalking), right stick turns, trigger pounces | WASD move, hold Shift to stalk, click or Space to pounce |

## Develop

Everything is in `index.html`: one unbundled ES module using Three.js from a CDN.
Serve the folder with any static server (for example `python3 -m http.server`) and open it.
WebXR needs HTTPS or `localhost`.

`window.__pvc` exposes the game state, rig, camera and config for debugging in the console.
Set `__pvc.CFG.timeScale = 4` to run the simulation faster.

## Roadmap

- [x] Single-player prototype: square, flight, AI flock, AI cat, both roles, round loop
- [ ] Multiplayer: shared positions and game state over WebRTC
- [ ] Proximity voice chat with distance falloff
- [ ] Cosmetics
