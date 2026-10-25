# Gridline Power House - Towers + Click-to-Hear update (v1.1)

This is the original React + Vite + Three.js walkthrough, updated to allow
outdoor exploration and narrated equipment inspection. It is not a Next.js
project. All nine original GLB files are preserved byte-for-byte.

## Start on Windows

Extract the ZIP into a new folder. Open a terminal inside `power-house-studio`
(the folder containing `package.json`), then run:

```sh
npm install
npm run dev
```

Open the Local address printed by Vite, normally `http://localhost:5173`.
Do not open `index.html` by double-clicking. Node.js 22.12 or later is a suitable
runtime for the pinned Vite version. Internet access is needed to install npm
dependencies. No Blender installation or API key is needed to run the app.

## Walk to the towers and meters

1. Click **Enter facility**.
2. Use **Go to** to choose **Outdoor yard**, **West tower**, **East tower**,
   **Meter panels**, or **Main entrance**.
3. Move using **W A S D** or the arrow keys. Hold either **Shift** key to move faster.
4. Click **Mouse look** to capture the mouse and turn by moving it. Press **Esc**
   to release the cursor. Alternatively, keep the cursor free and hold the
   right mouse button while dragging to look around.
5. Walk around either side of the main building to reach the yard normally.
   The camera is no longer forced into the building when you are outside beside it.
6. You can circle both tower bases. The meter shortcut brings you close to the
   relay/meter displays already present on the indoor switchgear cabinets.

Large building walls and major equipment have lightweight collision. The
floor height adjusts for the raised slab in the imported yard. Small structures,
fencing, internal partitions and open framing are not a complete physics model.
This is a visual tour, not a safe-clearance or access-route simulation.

## See the whole model

Choose **Overview**. Left-drag to orbit, scroll to zoom, and right-drag to pan.
You can click equipment in this mode too. Choose **Walk** to restore your previous
walking position. Selecting a **Go to** destination always returns to Walk mode.
The fullscreen button remains in the upper-right corner.

## Hear a component introduction

**Voice on** is enabled by default. Left-click an actual component to open its
information panel and play its English introduction. When the mouse is captured,
aim the crosshair at the component and click. **E** also inspects straight ahead.
A component closer to the camera blocks selection through it; you cannot select
an unseen transformer through a solid building wall.

- Clicking another component replaces the current introduction, without overlap.
- **Play introduction / Replay** repeats the selected introduction.
- **Stop** or **M** stops narration. Closing the information panel also stops it.
- The panel has a **Voice volume** slider. Press Esc first to use panel controls
  while the cursor is captured.
- **Voice off** disables automatic narration; clicking still shows the text.
  The panel's Play button can be used for an explicit manual playback.
- The original speaker button controls **ambient electrical hum separately**.
  The hum is reduced while an introduction is playing.
- The facility guide lists all 39 introductions. Its items can also be clicked.

The ZIP includes **39 synthesized English MP3 recordings**, not just a text-to-
speech promise or an API integration. They cover all 27 named groups in your
outdoor GLB, plus indoor equipment and distinct items such as meter displays,
the extinguisher, eyewash, entrance door and cable trenches. Small parts grouped
inside one source-model assembly share that assembly's introduction.

If you hear nothing, check Windows/browser volume and the Voice volume slider.
A visible playback-error message appears if a browser blocks the recording;
use **Play introduction** to retry. Recordings are served locally from
`public/audio` and do not require a voice service. Optional original Google Fonts
styling can fall back to system fonts when offline.

## What stayed the same

The source substation model, eight modular GLBs, original model positions,
animated entrance door, indoor equipment, scene lighting, fullscreen control,
ambient hum, guide concept, React/Vite stack, and Blender scripts are retained.
No GLB was rebuilt or replaced for this update.

## Source files

- `src/components/PowerHouseScene.jsx`: imports, positions and identifies GLB parts.
- `src/components/NavigationController.jsx`: walking, mouse look and travel destinations.
- `src/components/InteractionController.jsx`: nearest-visible-surface picking.
- `src/lib/navigation.js`: world bounds, floor heights, collisions and shortcuts.
- `src/hooks/useNarration.js`: one-at-a-time audio playback, cancellation and volume.
- `src/data/equipment.js`: component metadata and displayed introduction text.
- `src/App.jsx`: navigation controls, guide and introduction panel.
- `public/models/`: all nine original GLBs.
- `public/audio/`: the 39 included introductions.
- `blender/build_power_house_assets.py`: unchanged original Blender generation script.

To change the spoken scripts, edit `scripts/narration-scripts.json`, then run
`python scripts/build-narration.py` on a machine with **espeak** and **ffmpeg**.
This also updates the runtime catalog. Regeneration is optional; the MP3s are
already included. You can replace the MP3s with human recordings under the same
filenames; update the displayed transcript to match.

## Checks and build

```sh
npm test
npm run check:assets
npm run check:audio
npm run build
```

The 31 dependency-free tests cover navigation routes, collision bounds,
equipment coverage and audio-control behavior with test doubles. See
`docs/VALIDATION.md` for what was and was not verified in the delivery environment.

## Scope

The scene is illustrative. There are no live meter readings, real switching,
SCADA connectivity or validated electrical design clearances. Narration explains
component roles, not operating procedures. Some purposes cannot be inferred
from the supplied asset, and those introductions explicitly say so.

Technical background and original equipment-selection references are listed in
`docs/SOURCES.md`. They are not certifications of this layout.
