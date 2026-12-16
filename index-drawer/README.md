# Index Drawer

A small material archive: pull the copper handle to expose a shallow tray, then select one of six studio specimens. The drawer is an independent browser-native custom element, with no framework or runtime dependency.

## Use

```html
<script type="module" src="./index-drawer/index.js"></script>
<pk-index-drawer image-src="./assets/drawer-samples.webp"></pk-index-drawer>
```

Serve this directory over HTTP and open [the standalone demo](./demo.html). In a bundled app, import `@brajesh31-dev/index-drawer` to register the element. The standalone package includes code, engine, declarations and documentation, not the optional catalog artwork. Without the artwork, the swatches use built-in solid colors.

## Controls and data

| Attribute | DOM property | Meaning |
| --- | --- | --- |
| `open` | `open: boolean` | Reflected state. As in HTML boolean attributes, presence means true. |
| `selected` | `selected: Material \\| null` | Selected specimen ID. Unknown values are treated as no selection. |
| `image-src` | `imageSrc: string` | Optional HTTP(S) sprite URL. Relative URLs resolve against the host page. The sprite has three equal-width columns and two equal-height rows. |

The sprite reads left-to-right, first row then second: `linen-tape`, `indigo-glaze`, `terracotta`, `slate`, `sage-weave`, and `glass`.

Listen for the bubbling, composed `indexdrawerchange` event. Its frozen detail reports `open`, `selected`, `action` (`open`, `close`, or `select`) and `source` (`pointer`, `keyboard`, `drag`, or `control`). Programmatic updates do not emit user events.

## Motion, access and styling

The handle follows the pointer as the tray opens. Let go at 41% of the opening or closing distance to complete the move, or use a short flick. Releasing early returns the drawer to its prior state. A canceled drag never commits. The button is also clickable and responds to Enter or Space. Press Tab from the open button to reach the native radio group; arrow keys change the selected material. Escape closes the drawer and returns focus to its handle. Closed contents are inert. Reduced-motion settings disable settling animation while preserving direct manipulation.

Set `--pk-drawer-paper`, `--pk-drawer-ink` and `--pk-drawer-copper` on the element to adapt the look. The package’s `/engine` entry exports pure drag calculations for independent testing.

MIT © Brajesh Kumar
