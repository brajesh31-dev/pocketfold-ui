# Watermark Lift

Move a sheet of cotton paper into the light to reveal its maker’s mark.

[Try the standalone example](demo.html) or interact directly in the Pocketfold gallery.

## Interaction

Drag the metal tab toward the light. You can also use the slider’s arrow keys. Escape returns the sheet to shade. This is a visual reveal, not identification of a real paper stock.

## Integration

Serve the whole folder over HTTP, import `index.js`, and render `<pk-watermark-lift></pk-watermark-lift>`. Keep the engine and generated paper texture next to the module. The native custom element has no runtime dependencies.

The read-only `value` mirrors the visible state. The `watermarkliftchange` event bubbles across the shadow boundary and carries a frozen detail object. Use `npm pack .` in this folder for a local tarball; no registry publication is implied.

MIT code. Includes an original generated paper texture crop.
