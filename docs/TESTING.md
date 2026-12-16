# Testing and release boundaries

Run npm ci, npm test, npm run check:docs, npm run build, then npm run test:browser with Chromium available. CI installs Chromium for the hosted run.

- Geometry: deterministic results for stable IDs, measured row lengths, non-overlap, and a stable folder anchor across states.
- Choreography: bounded overshoot, completed endpoints, and reversal without replacing the target.
- Input: preview, click pin, pointer departure, keyboard toggles, Escape and mobile taps.
- Accessibility: the disclosure state and semantic list stay in sync; phone-width and reduced-motion behavior remain usable.
- Packaging: npm pack ./foldout-stack produces a standalone package containing its engine and types. A successful pack is not an external publication.
