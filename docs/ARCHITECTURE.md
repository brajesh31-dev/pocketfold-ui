# Architecture

The top-level Foldout Stack folder is independent of the containing gallery. The workbench registers the custom element and sends display preferences. A host needs just the component module and its engine to implement the same component contract.

## Layers

1. A back pocket and drafting grid establish depth without creating focusable objects.
2. The item layer renders original geometric glyphs and natural-width labels. It is decorative for assistive technology.
3. The stable front pocket is a native button. A separate semantic list exposes the names once the disclosure is open.
4. A workbench label reflects preview, pinned or closed state without owning the component state.

## State and motion

Mouse entry starts a temporary preview if hover is enabled. Pointer departure clears preview without changing a pin. A button activation converts preview to a pin or toggles an existing pin off. Escape clears both and suppresses accidental reopening until pointer re-entry. External state assignments do not emit user events.

The engine measures card and chip widths, reserves room for rotated extents, and packs responsive rows. Stable ID hashes determine tilt and row variation without consuming randomness. Closed positions sit partly behind the front pocket. The sampled reveal gets one restrained overshoot before settling. Retargeting starts from the last rendered pose, rather than replaying from a stale closed pose. Layout resize and reduced motion resolve directly to the right state.

## Boundaries

The item layer owns placement and presentation only. It does not fetch data, navigate, persist state, or execute host text. Imports use no framework. The engine is separately exported for tests and host-side geometry inspection.
