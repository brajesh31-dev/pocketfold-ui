# Gatefold Proof

Fold either wing over the middle panel, or close both to bring the two halves of the cover together.

[Open the standalone demo](demo.html). Activate Left fold and Right fold independently. Use Lay flat or Escape to reopen the entire sheet.

Serve the entire folder over HTTP and import its `index.js` before adding `<pk-gatefold-proof></pk-gatefold-proof>`. Keep the engine and local images beside the component.

The element exposes a frozen, read-only `value`. The `gatefoldchange` event bubbles across the shadow boundary on committed changes. State is in memory; it is not persisted. Touch and native keyboard controls do not depend on gestures. Motion respects the reduced-motion preference.

Use `npm pack .` from this folder to build a local archive. No registry publication is implied.

MIT code. Original generated imagery is packaged locally.
