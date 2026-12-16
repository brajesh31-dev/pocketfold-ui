# Start from Pocketfold UI

Choose the complete source archive from the [release](https://github.com/brajesh31-dev/pocketfold-ui/releases/tag/v1.0.0) to run or change the gallery. Choose the ready-to-serve static archive to host it without a build. The studio index contains exactly seven interactive component cards, with two demos inside the Foldout Stack card.

## Run the source

1. Extract the source archive into a new folder. Use Node 22 or newer.
2. Run `npm ci`, `npm run build`, then `npm run serve`.
3. Open the loopback URL printed by the server. The components are browser-native; no frontend framework or hosted API is required.

Serve the static ZIP's extracted contents over HTTP. Do not open its index through `file:`, because the browser uses ES modules. Do not upload workspace files that contain credentials.

## Reuse one component

Read [Release and installation](docs/RELEASING.md) for the individually named packages, direct tarballs, pinned CDN modules and shadcn source loaders. Each method has a different trust and deployment model. Packages and local releases can be installed without a live browser CDN; the registry copy uses a tiny loader pinned to the component release tag.

Treat the paper and scale readings as illustrative. Both 3D cards have SVG fallbacks, and sound starts off. Keep the original MIT license and the Three.js notices when redistributing the instrument packages.
