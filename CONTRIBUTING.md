# Contributing to the Nuomi template

Use Node.js 24. For validator work, run `node setup/nuomi.cjs check examples/relay.json` and `npm test`. The parser should reject invalid files before bundling or launching a browser. Add accepted and rejected values to `tests/check.test.cjs` for the same field.

## Verify a layout or timing change

1. Install with `npm ci --ignore-scripts` and run `npm run check`. Read the renderer terms in [LICENSING.md](LICENSING.md).
2. Run `npm run proof -- examples/relay.json`. Inspect both aspect ratios, the source credit, the status badge and the three sampled news frames. For masks, check the source rectangle under the crop and zoom.
3. For export changes also run `npm run render -- examples/relay.json` with the README prerequisites. Report frame count, timing errors, black frames and identical luma frames. Name any untested audio path.

CI runs type checking, validation and CLI tests. Keep generated proofs, renders, voice files and unpublished stories out of pull requests. Describe visual findings in words or use a newly cleared test fixture.

## Review and rights

Use a focused branch. Explain the observed problem, why the fix works and which checks you ran. Add only material you have permission to contribute. Identify the author, source and terms for any new file or dependency. Keep existing notices. Follow [the file-level license list](LICENSING.md) and use [private reporting](SECURITY.md) for sensitive issues.
