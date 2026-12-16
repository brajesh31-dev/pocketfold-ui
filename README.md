# Pocketfold UI

![Original Pocketfold editorial filing study](assets/folder-study.svg)

A light editorial interaction library by **Brajesh Kumar**. [Try the three live studies](https://brajesh31-dev.github.io/pocketfold-ui/#workbench). **Foldout Stack** is a tactile disclosure where the paper folder stays anchored and the contents fan out.

## The three components

| Component | Interaction | Source |
| --- | --- | --- |
| [Foldout Stack](https://brajesh31-dev.github.io/pocketfold-ui/#workbench) | Open a folder and let six photographic prints fan out from its tab. | [foldout-stack/](foldout-stack/) |
| [Index Drawer](https://brajesh31-dev.github.io/pocketfold-ui/#index-drawer) | Pull a physical handle to reveal an ordered set of specimen cards. | [index-drawer/](index-drawer/) |
| [Specimen Loupe](https://brajesh31-dev.github.io/pocketfold-ui/#specimen-loupe) | Move a magnifier over a ceramic shard and inspect its surface. | [specimen-loupe/](specimen-loupe/) |

Each is a native custom element with its own top-level module, independent engine, types, and standalone example. The demos use local generated photos; the components do not need a remote runtime.

## Run the workbench

```sh
npm ci
npm test
npm run build
npm run serve
```

Open the loopback address printed by the server. Switch between illustration tiles and chips, tune the scatter, and try click-only or hover-and-pin modes. The static workbench depends on no runtime package or remote asset.

## Use a component

API guides: [Foldout Stack](foldout-stack/README.md) · [Index Drawer](index-drawer/README.md) · [Specimen Loupe](specimen-loupe/README.md).

Copy the top-level component folder, or use its own package manifest to produce a local tarball. The source module and motion engine must stay together:

```sh
npm pack ./foldout-stack
```

The component has one native disclosure button, keyboard and touch activation, explicit pinned state and reduced-motion handling. Public npm is not claimed or published.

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
