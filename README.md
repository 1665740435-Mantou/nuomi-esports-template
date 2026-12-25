# Nuomi Esports News

**A League of Legends roster story, one video and two independently composed covers.**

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

## Render a proof

Use Node.js 24 and npm. Remotion may download its browser on first run.

```sh
npm ci
npm run check
npm run proof
```

Look in `out/Nuomi/checks/` for two covers and three video frames. Run `npm run dev` for Studio. The [episode guide](src/Nuomi/GUIDE.md) explains how to substitute cleared assets and run the [frame checks](setup/nuomi-check.py).

---

**More from my creator portfolio**

[Mawo Match Insights](https://github.com/1665740435-Mantou/mawo-lol-insights) · [Orbit Desk Lab](https://github.com/1665740435-Mantou/orbit-desk-lab) · [Golden Path](https://github.com/1665740435-Mantou/golden-path) · [Esports Editing Skill](https://github.com/1665740435-Mantou/esports-profile-edit) · [Esports Video Studio](https://github.com/1665740435-Mantou/esports-video-studio)
