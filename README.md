# The Ninth Bell

A complete, original first-person horror game that plays offline in a
desktop browser from its own files. One HTML file, no dependencies,
no network requests, no image or audio assets — every texture, sprite
and sound is generated procedurally in code.

![The title screen](screenshots/01-title.png)

## The house that rings itself

Eight bells were cast for the chapel of St. Veran. The ninth was never
cast — yet it tolls at 3 a.m., and something in the dark walks toward
the sound.

You are locked in the house with a torch, a failing battery, and six
confession reels to recover. Find all six, and the chain on the west
door comes loose. The thing in the house hunts you through the rooms
by the shortest path. It only moves when you are not looking at it.
Mostly. Looking at it costs you your sanity; so does the dark, and so
does its nearness. Each reel you take makes it bolder, and if you
outrun it for too long, it is simply… elsewhere. Closer.

## How to play

Open `game/index.html` in a desktop browser. That is all — it works
from `file://`, offline.

| Key | Action |
| --- | --- |
| W A S D / arrows | move |
| Mouse (click to capture) or drag | look |
| Shift | run |
| E | take a reel / battery, open the west door |
| F | torch on/off |
| P | pause |

Touch: hold the left half of the screen to walk, drag the right half
to look.

## What's in it

- A raycast first-person renderer written from scratch (textured
  walls, distance shading, sprite occlusion, torch cone with flicker,
  film grain, low-sanity vignette) in a single file.
- A 24×24 house with distinct wings: brick chapel, portrait gallery,
  green-tiled washrooms, wood-panelled south hall — all textures drawn
  in code, including a portrait whose sitter was scratched out.
- An entity that pathfinds to you (BFS), freezes and creeps under your
  gaze, relocates when left behind, and is only half seen in the dark:
  pale hands, hollow eyes that catch the light before the rest of it.
- Sanity and torch-battery systems, six story reels, batteries,
  candles, cracked bells, a chained exit door, death and escape
  endings with run summary, pause, and a title screen.
- Fully synthesized audio (WebAudio): an inharmonic bell that should
  not exist, room drone, whispers, proximity heartbeat, footsteps.
  Sound starts on your first click, per browser rules.

## Repository layout

```
main.ts          Node 22 entry: validates the entry, copies game to out/
game/index.html  the whole game (open this to play)
screenshots/     4 real frames of the game
DOSSIER.md       design and technical notes
LICENSE          MIT
```

Run `node main.ts` (Node.js 22.18 or later) to validate the entry and
produce a playable copy under `out/`.

## License

MIT — see `LICENSE`. The game, its art, sounds, names and story are
original to this project.
