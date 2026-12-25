# Nuomi Esports News

**A League of Legends roster story, one video and two independently composed covers.**

**[Source license and exclusions](LICENSING.md)** — MIT covers the listed template code, exporter, validators and tests. Stories, artwork, branding, media and upstream packages are excluded. Remotion has separate terms and the locked `@remotion/effects` declares `UNLICENSED`.

## Validate a story before rendering

Use Node.js 24. From the repository root, try the [synthetic relay report](examples/relay.json) with its [source diagram](public/relay.svg). This command runs locally without package installation or a browser.

```
node setup/nuomi.cjs check examples/relay.json
```

Expect `{"frames":360,"verified":false,"captions":3}`. The validator checks declared dimensions, box bounds, relative asset paths, timing and caption overlap. It cannot verify the editorial claim, actual source dimensions or the visual result. Invalid stories return code 1 before browser startup.

## Install and render

Review [renderer and asset terms](LICENSING.md) first. From the repository root run the checks below. The first proof may download Chrome Headless Shell.

```
npm ci --ignore-scripts
npm run check
npm test
npm run proof
```

The default nine-second story produces two covers and three video frames in `out/Nuomi/checks/`. `npm run build` also runs this proof. For the six-second fixture use `npm run proof -- examples/relay.json`. Use `npm run dev` for Studio.

For full export, install Python 3 with NumPy and put FFmpeg and ffprobe on PATH. The default Python launcher is `py` on Windows and `python3` elsewhere. Set `NUOMI_PYTHON` to a Python executable if needed.

```
npm run render -- examples/relay.json
```

Each full export creates a timestamped directory under `out/Nuomi/`. Check the MP4, covers, story and `frame-check.json`. The sample is intentionally silent. A frame-check failure returns a nonzero exit even if the movie was encoded. See the [episode guide](src/Nuomi/GUIDE.md) for the field definitions and export modes.

A mid laner and a jungler play a scrim together. Does that mean they signed? I built the template around the gap between those two claims. One verification flag controls the status badge across the video and both covers, so a thumbnail can't accidentally announce a transfer the script still treats as a rumor.

![Fictional mid and jungle tryout story with an unconfirmed badge](preview/Nuomi-16x9.png)

| 4:3 cover | Source frame from the video |
| --- | --- |
| ![Standalone 4 by 3 composition](preview/Nuomi-4x3.png) | ![Practice report with source credit and captions](preview/news-264.png) |

## How the story travels

1. [Story configuration](src/Nuomi/story.ts) collects sources, captions, timing and the confirmation flag. The included practice report is fictional.
2. [News sequence](src/Nuomi/News.tsx) opens with the question, shows the source and closes with what remains unknown. The timeline runs at 1920 × 1080 and 60 fps.
3. [Cover layouts](src/Nuomi/Cover.tsx) use a two-line title at 1600 × 900 and a single line at 1600 × 1200. Each has its own subject placement.
4. [Source masks](src/Nuomi/Art.tsx) follow the original image coordinates across crops and zooms. I check the source, the enlarged excerpt and both covers before release.

## Project notes

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Version and roadmap](ROADMAP.md) · [Licensing and attribution](LICENSING.md)
