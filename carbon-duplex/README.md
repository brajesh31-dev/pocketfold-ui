# Carbon Duplex

Draw on the top sheet and watch a blue carbon duplicate appear in sync.

[Try the standalone example](demo.html) or interact directly in the Pocketfold gallery.

## Interaction

Draw on the original with a mouse or finger. With the pad focused, use the arrows to move and Space to start or finish a stroke. Escape cancels the current keyboard stroke. Carbon marks are not saved, are limited to 32 strokes, and can be undone.

## Integration

Serve the whole folder over HTTP, import `index.js`, and render `<pk-carbon-duplex></pk-carbon-duplex>`. Keep the engine and generated paper texture next to the module. The native custom element has no runtime dependencies.

The read-only `value` mirrors the visible state. The `carbonduplexchange` event bubbles across the shadow boundary and carries a frozen detail object. Use `npm pack .` in this folder for a local tarball; no registry publication is implied.

MIT code. Includes an original generated paper texture crop.
