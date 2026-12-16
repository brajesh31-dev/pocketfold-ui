# Release and installation

Pocketfold UI v1.0.0 is a seven-component browser-native collection. A card in the studio index is an interactive demo, not an image of a control. These distribution channels carry the same component version, with different install requirements.

## Distribution

- **GitHub Pages** serves the playable gallery, standalone demos, and the shadcn-compatible registry.
- **GitHub Releases** provides one immutable tag and tarball per component, plus the [complete v1.0.0 release](https://github.com/brajesh31-dev/pocketfold-ui/releases/tag/v1.0.0). The complete release includes the source starter, ready-to-serve website and all seven component archives.
- **GitHub Packages** is scoped to `@brajesh31-dev` and may require GitHub authentication. This is not publication to npmjs.com. npm, pnpm, Yarn and Bun are install clients, not separate release destinations.
- **jsDelivr** resolves the component's exact Git tag. The shadcn registry copies a short plain-JavaScript loader that imports that same version; it does not copy binary assets or require React.

## Install

| Component | GitHub Packages dependency | Component release |
| --- | --- | --- |
| Foldout Stack | `@brajesh31-dev/foldout-stack@1.0.0` | [Direct tarball and SHA-256](https://github.com/brajesh31-dev/pocketfold-ui/releases/tag/foldout-stack-v1.0.0) |
| Gatefold Proof | `@brajesh31-dev/gatefold-proof@1.0.0` | [Direct tarball and SHA-256](https://github.com/brajesh31-dev/pocketfold-ui/releases/tag/gatefold-proof-v1.0.0) |
| Paper Loom | `@brajesh31-dev/paper-loom@1.0.0` | [Direct tarball and SHA-256](https://github.com/brajesh31-dev/pocketfold-ui/releases/tag/paper-loom-v1.0.0) |
| Watermark Lift | `@brajesh31-dev/watermark-lift@1.0.0` | [Direct tarball and SHA-256](https://github.com/brajesh31-dev/pocketfold-ui/releases/tag/watermark-lift-v1.0.0) |
| Carbon Duplex | `@brajesh31-dev/carbon-duplex@1.0.0` | [Direct tarball and SHA-256](https://github.com/brajesh31-dev/pocketfold-ui/releases/tag/carbon-duplex-v1.0.0) |
| Fiber Bend | `@brajesh31-dev/fiber-bend@1.0.0` | [Direct tarball and SHA-256](https://github.com/brajesh31-dev/pocketfold-ui/releases/tag/fiber-bend-v1.0.0) |
| Folio Balance | `@brajesh31-dev/folio-balance@1.0.0` | [Direct tarball and SHA-256](https://github.com/brajesh31-dev/pocketfold-ui/releases/tag/folio-balance-v1.0.0) |

For GitHub Packages, configure the scope and authenticate using a read-packages credential through your local GitHub Packages setup. Do not commit tokens.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/fiber-bend@1.0.0
```

For an offline install, download the `.tgz` and checksum from the component release. Verify the listed digest, then run `npm install ./brajesh31-dev-fiber-bend-1.0.0.tgz`. No token is needed for the public release download.

For a static CDN install, change the slug consistently in the tag, path, and custom element:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/pocketfold-ui@fiber-bend-v1.0.0/fiber-bend/index.js"></script>
<pk-fiber-bend></pk-fiber-bend>
```

For a registry loader:

```sh
npx shadcn@latest add https://brajesh31-dev.github.io/pocketfold-ui/r/fiber-bend.json
```

That writes `public/pocketfold/fiber-bend.js`. Serve it from your application and use it as a module before rendering the custom element. The exact public Git tag remains a network dependency of this particular form of install.

## Verify and publish

The release workflow accepts the main revision only after Quality, CodeQL, secrets/malware and the public Pages deployment all match it. It verifies a single branch, no open issues or pull requests, the seven checked-in manifests, offline package installation and release file digests. Existing tags and registry package versions are not overwritten. Check the remote package integrity, the exact archive checksums and the installed result, not just that a workflow was triggered.
