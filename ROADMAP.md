# Version and roadmap

This work is unreleased. Use the commit ID when reporting a result. For a future release, use semantic versioning. Reserve major changes for incompatible behavior, minor changes for compatible features and patches for compatible fixes. Record migrations and verification steps before tagging.

## Current behavior

The story contract uses seconds for scene transitions, milliseconds for captions and source pixels for masks. The three composition IDs and the 60 fps timebase are compatibility points. Document conversion steps for changes that would alter existing renders.

## Next work

1. Compare declared raster dimensions to decoded dimensions and warn about masks that cover an unexpected area.
2. Add a synthetic voice-offset test and verify both audio and video end times against the requested duration. The current relay fixture is silent.
3. Resolve the renderer dependency terms and asset permissions before distributing any bundle.
