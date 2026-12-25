# Prepare a new episode

Run `npm run proof` to generate the default story. Copy `out/Nuomi/checks/story.json` to a new file before editing it. Keep each episode's assets in a separate folder under `public/`. Use forward slashes in paths relative to that folder's public root.

## Story fields

| Field | How to use it |
| --- | --- |
| `verified`, `section`, `date` | Set the flag to true only after official confirmation. Otherwise all three layouts show UNCONFIRMED. Supply the section and date separately. |
| `cover`, `deck` | Provide two short headline fragments and a supporting line. The wide cover stacks the fragments. The 4:3 cover joins them. |
| `players` | Supply zero to two people with name, role and actual team. Omit unverified photos. Use an empty array for a source-led story. |
| `photo` | Supply file, original width and height, credit, masks and a head box including ears, hair and chin. Omit the path for transparent PNGs. Recheck outlines after any swap. |
| `articles` | Supply one or two source images with dimensions, credit and a short label. Use `focus` for a specific excerpt. Set `newsCover` to use the first source on the cover. |
| `masks`, `focus` | Rectangles are [left, top, width, height] in source pixels. Provide a list of masks or an empty array, and at most one focus rectangle. Repeat the same masks for each use of the image. |
| `mark` | Toggle the corner mark defined in Art.tsx. |
| `voice`, `trim`, `duration` | Give the voice file, source offset and episode length in seconds. Leave the voice string empty for silence. |
| `newsAt`, `recapAt` | Set the two transition starts in seconds. Leave at least 0.54 seconds for each transition. |
| `captions` | Use text, startMs and endMs measured from the beginning of the episode. Set unused timestampMs and confidence to null. |
| `recap` | Optional number, unit, and first/last date-event pairs. Omit this object to close on the source credit. |

## Preview and export

Run from the repository root. Omit the file argument for the fictional example.

```sh
node setup/nuomi.cjs check story.json
node setup/nuomi.cjs proof story.json
node setup/nuomi.cjs stills story.json
node setup/nuomi.cjs movie story.json
node setup/nuomi.cjs all story.json
```

Proofs update the checks folder. Other modes create a timestamped folder under `out/Nuomi/`. Full video checks use Python 3 with NumPy, FFmpeg and ffprobe. The exporter calls `py` on Windows or `python3` elsewhere. Set `NUOMI_PYTHON` to an executable path to override detection. On Windows you can also drop a story file on `render.cmd`.

Studio exposes Nuomi-News, Nuomi-4x3 and Nuomi-16x9. For custom Studio input, put the story object under the prop `s`. The command-line exporter takes the story directly.

Check credits, names, status, source masks and subtitle placement in all outputs before sharing. Keep unredacted material outside the repository.
