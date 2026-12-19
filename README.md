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
| Flap | Swing both arms down. Tilt hands forward for forward thrust, level to hover, back to fly backward. Stroke harder on one side to bank. | Space. Hold S for a backward stroke, X to hover, A/D to bank |
| Steer | Once you have airspeed you fly where you look: turn your head, look up to climb, down to dive | Mouse |
| Glide | Arms out wide and level; wider is more lift | Hold Shift |
| Free look | Right stick (airborne it never changes course) | Hold right mouse button |
| Walk | Left stick | WASD |
| Eat | Stand in crumbs. Three crumbs fill the poop meter | same |
| Bombs away | Left trigger or X/A | Left click or E |

You can land on everything: fountain rims, lamp tops, the lions, Nelson's hat, benches, window ledges, roofs.
Fountain water will not hold you. Flying into a wall costs you your airspeed. While a bomb is ready you see its
predicted path and landing ring; once it's away, a bomb cam window rides down with it and holds on the splat. A direct hit stuns the cat and scores a bonus.

### Cat

| Action | VR | Desktop |
|---|---|---|
| Run / stalk | Left stick; push it gently to stalk, which pigeons facing away don't notice | WASD, hold Shift to stalk |
| Turn | Right stick | Mouse |
| Charge and leap | Hold the trigger to crouch, release to spring where you look | Hold Space, release |
| Quick pounce | Tap the trigger | Click |
| Wall kick | Trigger again while clawed onto a wall | Space or click while on a wall |
| Climb a post | Run into a lamp post or column, stick up to shimmy, trigger to leap off | Walk into it, W to shimmy, Space to leap off |

The cat keeps its momentum, so a running leap goes further. Look up to leap high, flat to leap far. In the air it claws a
short wall-run up any wall it meets and mantles onto any ledge within reach, so the framing buildings go ledge by ledge,
the gallery goes terrace, window ledge, roof, central block, attic, dome, and the column goes tier by tier up the pedestal.
Walls and poles use up grip (the meter on the HUD), which comes back on solid ground. Only the column shaft itself is too
smooth to climb.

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
- [ ] Multiplayer: shared positions and game state over WebRTC
- [ ] Proximity voice chat with distance falloff
- [ ] Cosmetics
