# Pocketfold UI

![Original Pocketfold editorial filing study](assets/folder-study.svg)

A light editorial interaction library by **Brajesh Kumar**. [Try the seven live studies](https://brajesh31-dev.github.io/pocketfold-ui/#workbench). **Foldout Stack** is a tactile disclosure where the paper folder stays anchored and the contents fan out.

## The seven components

| Component | Interaction | Source |
| --- | --- | --- |
| [Foldout Stack](https://brajesh31-dev.github.io/pocketfold-ui/#workbench) | Open a folder and let six photographic prints fan out from its tab. | [foldout-stack/](foldout-stack/) |
| [Gatefold Proof](gatefold-proof/demo.html) | Fold the two wings of a photographed paper proof independently. | [gatefold-proof/](gatefold-proof/) |
| [Paper Loom](paper-loom/demo.html) | Choose which strip goes over at each individual crossing. | [paper-loom/](paper-loom/) |
| [Watermark Lift](watermark-lift/demo.html) | Move a paper sample into the light to reveal its watermark. | [watermark-lift/](watermark-lift/) |
| [Carbon Duplex](carbon-duplex/demo.html) | Draw on one sheet and transfer each stroke to a second sheet. | [carbon-duplex/](carbon-duplex/) |
| [Fiber Bend](fiber-bend/demo.html) | Compress a paper strip between two brass jaws. | [fiber-bend/](fiber-bend/) |
| [Folio Balance](folio-balance/demo.html) | Add stock to suspended pans and balance the loads. | [folio-balance/](folio-balance/) |

Each is a native custom element with its own top-level module, independent engine, types, and standalone example. The demos use local generated photos; the components do not need a remote runtime.

Each live gallery card keeps its demo, current value, instructions and source install commands together. Use the standalone examples from the component documentation. The Foldout Stack card contains both folder variants.

## Release and installation

[GitHub v1.0.0 release](https://github.com/brajesh31-dev/pocketfold-ui/releases/tag/v1.0.0) · [Seven install commands](docs/RELEASING.md) · [Starter guide](TEMPLATE.md) · [Live registry](https://brajesh31-dev.github.io/pocketfold-ui/r/registry.json)

## Run the workbench

```sh
npm ci
npm test
npm run build
npm run serve
```

Open the loopback address printed by the server. Switch between illustration tiles and chips, tune the scatter, and try click-only or hover-and-pin modes. The static workbench depends on no runtime package or remote asset.

## Use a component


Copy the top-level component folder, or use its own package manifest to produce a local tarball. The source module and motion engine must stay together:

```sh
npm pack ./foldout-stack
```

The component has one native disclosure button, keyboard and touch activation, explicit pinned state and reduced-motion handling. Public npm is not published; see the release guide for supported channels.

## Project layout

| Path | Purpose |
| --- | --- |
| [foldout-stack/](foldout-stack/) | Top-level component folder with module, engine, types, package manifest, MIT and standalone demo. |
| [assets/](assets/) | Local generated material photography, SVG cover art and mark. |
| [Architecture](docs/ARCHITECTURE.md) | Hover versus pin state, layered scene and reverse motion. |
| [Accessibility](docs/ACCESSIBILITY.md) | Keyboard contract, semantics, focus and reduced motion. |
| [Testing](docs/TESTING.md) | Checks and release boundaries. |
| [llm.txt](llm.txt) | Machine-oriented project map and conventions. |

## Verification

Run the checks in [the testing guide](docs/TESTING.md). CI verifies the same behavior in Chromium, including a phone-width touch session. See [MIT](LICENSE) for licensing and [Security](SECURITY.md) for responsible reporting.

## Paper studies

- [Gatefold Proof](gatefold-proof/README.md): fold two separate wings over a paper proof.
- [Paper Loom](paper-loom/README.md): edit the over-under order of individual paper crossings.

## Optional instrument sound

The two 3D instruments are muted until the viewer enables sound. They share the on-demand renderer in the gallery, fall back to SVG when necessary, and do not require a separate launch button.
