# Paper Loom

Edit each over-under crossing independently in a four-by-four paper weave.

[Open the standalone demo](demo.html). Tab to the weave, move with arrow keys, and use Enter or Space to switch the selected crossing. Reset weave restores the alternating pattern.

Serve the entire folder over HTTP and import its `index.js` before adding `<pk-paper-loom></pk-paper-loom>`. Keep the engine and local images beside the component.

The element exposes a frozen, read-only `value`. The `paperloomchange` event bubbles across the shadow boundary on committed changes. State is in memory; it is not persisted. Touch and native keyboard controls do not depend on gestures. Motion respects the reduced-motion preference.

Use `npm pack .` from this folder to build a local archive. No registry publication is implied.

MIT code. Original generated imagery is packaged locally.
