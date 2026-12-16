# Folio Balance

Load two paper stocks and find where their weights balance.

[Try the standalone example](demo.html), or use the interactive card in the studio index.

## Interaction

Tap a pan to add one sheet. Tap a full pan to clear it. Try three cotton sheets against two vellum sheets. A device that prefers reduced motion sees the same values without spring interpolation. The readings are illustrative, not calibrated measurements.

## Installation

Serve the whole folder over HTTP. Import `index.js` and then render `<pk-folio-balance></pk-folio-balance>`. Keep the engine, renderer and assets together. Run `npm pack .` in this folder to generate a local archive.

The read-only `value` exposes the current reading. Changes emit `foliobalancechange`, which bubbles across the shadow boundary with frozen detail.

## Rendering and audio

The 3D renderer loads near the viewport. The SVG fallback remains interactive if WebGL is unavailable or if the host sets `no-3d`. Both choices preserve the same controls and state. Audio is silent by default; the host can add the `sound` attribute after a user opts in. Foley begins on an interaction, not on page load.

Original geometry and paper/brass texture crops are distributed with the component, as are synthesized Foley samples. WebGL rendering uses MIT-licensed Three.js; see [the bundled license](THREE-LICENSE.txt).
