# Dossier — The Ninth Bell

## One-line pitch

A first-person survival-horror game in a single offline HTML file:
recover six confession reels from a house where a bell that was never
cast tolls at 3 a.m., while the thing that walks toward the sound
hunts you — and only moves when you are not looking at it. Mostly.

## What the screenshots show

1. **01-title.png** — Title screen over the live 3D hall: the entity
   stands behind a candle at the far end, half seen.
2. **02-the-dark-hall.png** — Gameplay: torch-lit wood-panelled hall,
   the entity mid-distance, a glowing reel beyond it, objective line,
   sanity and torch-battery readouts, reel counter (2/6).
3. **03-it-is-watching.png** — The entity close, in the portrait
   gallery, after taking reel four; sanity is low (red bar, red
   vignette) and the reel's story fragment is on screen.
4. **04-it-found-you.png** — Death screen: "IT FOUND YOU", with the
   run summary (reels recovered, time survived) and retry.

The escape ending ("YOU ESCAPED", with time and remaining sanity)
exists in game but is not among the four screenshots.

## Design

- **Core loop.** Explore a 24×24 house, collect 6 reels placed in the
  far corners and centre, manage torch battery (batteries refill it)
  and sanity, then escape through the chained west door.
- **The entity.** BFS pathfinding through the house; speed rises with
  each reel taken; under a lit gaze it freezes and only creeps, in
  darkness or unwatched it comes at full speed; if left far behind
  for ~18 s it relocates to a dark spot near you with a whisper, so
  hiding in a corner never works. Touch means death (jumpscare rush,
  then the death screen).
- **Sanity.** Drains in darkness, near the entity, and while looking
  at it; slowly recovers in torchlight away from it. At zero, your
  mind lets go and the house keeps you. Low sanity pulses the screen
  edges red.
- **Story.** Each reel plays a one-line fragment that escalates: a
  child counting bells and stopping at eight; a choir with one voice
  only breathing; "We built the ninth bell out of—"; your own
  footsteps recorded tomorrow; the warden whispering your name,
  dead since 1913; the tolling itself.
- **Audio.** All synthesized: inharmonic bell partials (deliberately
  wrong ratios), detuned low drone, filtered-noise room tone and
  whispers, proximity heartbeat that quickens as it closes in,
  footsteps, pickup and death stings.

## Technical notes

- Single file `game/index.html` (~42 KB), zero dependencies, zero
  network requests, plays from `file://` offline.
- Custom raycaster: DDA wall casting with per-column texture sampling
  from procedurally painted 256×256 canvas textures (peeling damask
  wallpaper, damp brick, wood panelling, cracked chapel tile, a
  scratched-out portrait, the chained west door), distance/side
  shading, warm torch falloff, billboarded sprites with per-strip
  wall occlusion, radial darkness + beam composite, film grain and
  scratch lines.
- Sprites (entity, reels, batteries, candles, bells) are drawn in
  code on offscreen canvases; the entity's eyes are rendered as a
  separate glow pass so they catch the light before its body does.
- `main.ts` (Node 22.18+) validates the entry — game present, no
  external references, 3–4 screenshots — and copies the game to
  `out/`.
- Screenshot poses are built into the game as `?shot=title|corridor|
  entity|death`, which poses the real game in a real state; the
  frames are renders of the game's own code.

## Originality

Name, setting, story, art, sounds and code are original to this
project, written for this entry. No commercial game's assets, names
or levels are used. MIT licensed.
