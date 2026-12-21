# Build log — The Ninth Bell

A summary of how this entry was built with an AI coding agent.
It contains only material directly related to this game.

## Brief

Build a complete, original horror game that plays offline in a desktop
browser from static files, shown in its screenshots: dark rooms the
player moves through, a lit cone or torch, one thing in the dark that
is only half seen, a resource or health readout, and a death or
escape screen. Keyboard and mouse. No network requests.

## Design decisions

- First-person raycast renderer written from scratch in one HTML
  file, so the game is a single self-contained file with no assets
  and no dependencies.
- Original setting and story: a chapel house where a ninth bell that
  was never cast tolls at 3 a.m.; recover six confession reels and
  escape through a chained west door.
- The entity hunts by BFS pathfinding, freezes and creeps under a lit
  gaze, moves freely when unwatched, speeds up with each reel taken,
  and relocates near the player if left behind too long.
- Sanity and torch-battery resources, both shown in the HUD; darkness,
  proximity and looking at the entity drain sanity.
- All textures and sprites painted procedurally on offscreen canvases
  (peeling wallpaper, brick, wood panelling, chapel tile, a
  scratched-out portrait, the chained door; the entity, reels,
  batteries, candles, bells).
- All audio synthesized with WebAudio: inharmonic bell partials, low
  drone, whispers, proximity heartbeat, footsteps, stings.

## Implementation steps

1. Wrote the house map (24×24) and verified every open cell, pickup,
   candle, bell and the exit door are reachable from the start.
2. Implemented procedural textures and sprites, then the raycaster
   (DDA casting, textured columns, distance shading, sprite strips
   with wall occlusion, torch cone and darkness composite, film
   grain).
3. Implemented player movement and collision, pointer-lock and drag
   look, touch fallback, interaction prompts, pickups, the chained
   door, death and escape endings, pause and title screens.
4. Implemented the entity AI, sanity/battery systems, story fragments
   for the six reels, and synthesized audio.
5. Added screenshot poses (`?shot=title|corridor|entity|death`) that
   pose the real game in real states for the entry screenshots.
6. Wrote `main.ts` (Node 22) to validate the entry and copy the game
   to `out/`, plus README, dossier and MIT license.

## Verification

- JavaScript syntax checked with Node.
- Headless simulation of the game logic: movement, entity hunting,
  collecting all six reels, opening the west door to escape, death by
  entity contact, and the death-screen transition all pass.
- Map connectivity checked programmatically (all 287 open cells
  reachable; all pickups on open cells).
- Screenshots rendered from the game's own rendering code in the
  posed states, with the HUD/title/death DOM layer composited to
  match the in-browser layout.
- `node main.ts` passes: single file, offline, no external
  references, 4 screenshots present.

## Known limitations

- `vendor/makefun-game.ts` from the starter kit is not included; the
  kit was not downloaded or run.
- This log is a summary of the build, not a full session transcript.
