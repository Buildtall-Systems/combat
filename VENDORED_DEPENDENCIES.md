# Vendored Dependencies

All dependencies are vendored locally in `js/vendor/`. Zero CDN, zero npm.

| Library | Version | License | File(s) | Source |
|---------|---------|---------|---------|--------|
| PixiJS | 8.16.0 | MIT | `pixi.min.mjs` | https://pixijs.com/ |
| nostr-tools | 2.10.4 | MIT | `nostr-tools/` | https://github.com/nbd-wtf/nostr-tools |

## Updating a Dependency

1. Download the new version from the source
2. Replace the file(s) in `js/vendor/`
3. Test locally with `make dev`
4. Update version in this table
5. Commit with message: `vendor: update <lib> to <version>`
