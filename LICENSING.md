# Licensing and attribution

Copyright (c) 2026 1665740435-Mantou

The copyright holder licenses the original project code in the files listed below under the [MIT License](LICENSES/MIT.txt), subject to the exclusions on this page. This includes earlier and newly added code, whether written directly or with AI assistance, to the extent the holder has the right to license it.

The list applies even where a file has no SPDX header. A listed file can contain excluded material. Include the MIT copyright and permission notice with copies or substantial portions of the covered code. Preserve all existing notices.

## Covered source files

Paths are relative to the repository root. Only the listed paths are included.

### Export, validation and tests

- [`setup/nuomi-check.py`](setup/nuomi-check.py)
- [`setup/nuomi.cjs`](setup/nuomi.cjs)
- [`setup/validate.cjs`](setup/validate.cjs)
- [`tests/check.test.cjs`](tests/check.test.cjs)

### Composition, layout, types and entry points

- [`src/Nuomi/Art.tsx`](src/Nuomi/Art.tsx)
- [`src/Nuomi/Cover.tsx`](src/Nuomi/Cover.tsx)
- [`src/Nuomi/News.tsx`](src/Nuomi/News.tsx)
- [`src/Nuomi/index.tsx`](src/Nuomi/index.tsx)
- [`src/Nuomi/render.cmd`](src/Nuomi/render.cmd)
- [`src/Nuomi/render.ts`](src/Nuomi/render.ts)
- [`src/Nuomi/story.ts`](src/Nuomi/story.ts)

## Scope limits

Files outside the list receive no new license here. This includes the documentation, repository metadata, CI workflows and JSON configuration. Third-party and unverified external code, dependencies, data and fixtures, identity marks, fonts, artwork, images, audio, video and other media are excluded even when embedded in a listed file. MIT covers the test logic. Test inputs and generated media stay outside the grant.

Imports, builds and bundled copies do not extend this grant. Existing licenses and copyright notices continue to apply. No trademark or endorsement rights are granted.

## Template code, stories and marks

- In `src/Nuomi/story.ts`, MIT covers the original type declarations (`Box`, `Source`, `Player` and `Story`) and related code. The exported `story` value, including the default captions and credits, is excluded. The imported caption type remains upstream.
- In `src/Nuomi/Art.tsx`, the original layout, timing, crop and masking code is covered. Exclude the `Brand` component with the NUOMI mark and wordmark, and the inline `stamp` and `scatter` artwork. Use of those elements in a cover or news layout does not license them.
- Exclude `src/Nuomi/GUIDE.md`, `examples/relay.json`, `public/demo.svg`, `public/relay.svg` and all three PNGs under `preview/`. Photos, voice tracks, music, captions, article content, input stories and rendered media are excluded. Arial, Arial Black and Impact are requested by name. No font binaries are supplied.

## Renderer dependencies

Remotion 4.0.544, its CLI, bundler and renderer point to their own license texts. Review `node_modules/remotion/LICENSE.md`, its THIRD_PARTY_LICENSES.md and the separate terms of each installed package. This project grants no rights to Remotion or any other dependency.

**Unresolved upstream permission** — The lock and installed manifest for `@remotion/effects` 4.0.544, pulled in by `@remotion/studio`, say **UNLICENSED**. A third-party notices file is present. No permission for the effects package is inferred from that file or from the licenses of sibling packages. Confirm upstream permission before redistributing it.

The captions package and React declare their own MIT terms. Other lock entries include TypeScript (Apache-2.0), MediaBunny and encoder packages (MPL-2.0) and caniuse-lite (CC-BY-4.0). Chrome Headless Shell, FFmpeg, ffprobe, Python, NumPy and codecs remain separately supplied tools.
