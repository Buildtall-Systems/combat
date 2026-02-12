# Combat — Context Index

## Vendored Libraries
- **PixiJS 8.16.0**: `js/vendor/pixi.min.mjs` — WebGL renderer, pixel art support
- **nostr-tools 2.10.4**: `js/vendor/nostr-tools/` — NIP-07 authentication

## Key References
- Research: `thoughts/research/2026-02-11_20-10-26_atari-combat-clone.md`
- Plan: `thoughts/plans/2026-02-11_20-15-03_atari-combat-clone.md`
- TIA Sound: Stella TIASound.c, MAME tiasound.cpp, jigo2600 TIA_Sound.md
- Combat Disassembly: atariage.com/2600/archives/combat_asm
- TIA Hardware Notes: atarihq.com/danb/files/TIA_HW_Notes.txt
- NTSC Palette: lospec.com/palette-list/atari-2600-palette-ntsc-version

## Architecture
- Zero build step — native ES modules
- PixiJS renders at 160x192, CSS upscale with integer scaling + letterbox
- Fixed timestep (1/60s) game loop with interpolation
- AudioWorklet for TIA-faithful sample-by-sample synthesis
- Go WebSocket backend with Hub-Room-Client architecture
