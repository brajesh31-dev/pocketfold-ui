# Authoring the optional instrument renderer

The gallery ships a prebuilt browser module in both component folders, so neither standalone package requires a bundler. The modules are byte-identical; the gallery requests only one. Their source is [scene.js](scene.js), and the build uses Three.js 0.187.0 and Vite 8.4.3. Three's MIT notice is included in both packages.

Regenerate in an isolated authoring checkout with those tool versions installed, then run `vite build --config tools/bench/vite.config.mjs`. Copy the generated `bench-renderer.js` from the configured output directory into both component folders. Confirm the files match with a byte comparison before committing. Ordinary gallery CI consumes the prebuilt files and runs the real WebGL and fallback demos.

The geometry and lighting were designed for this archive. The material rasters are original generated cotton-paper and brushed-brass texture crops. The short audio files were synthesized for paper deformation, a moving jaw, and scale contact; no third-party clips were used.

The renderer uses browser UUIDs as internal object keys, with a module-local counter fallback when browser UUIDs are unavailable. Non-security visual sampling is deterministic and kept separate from the ID path. No renderer values are used as credentials. The transform does not exclude either module from CodeQL.
