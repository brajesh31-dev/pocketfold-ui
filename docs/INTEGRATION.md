# Integration

First read the [component API](../foldout-stack/README.md). Import the module once per page. Assign data to the element property after registration; do not interpolate data into HTML.

```js
await customElements.whenDefined("pk-foldout-stack")
const stack = document.querySelector("pk-foldout-stack")
stack.items = [
  { id: "rhythm", label: "Rhythm", motif: "ribs", tone: "mint" },
  { id: "light", label: "Light", motif: "sun", tone: "peach" }
]
stack.addEventListener("foldoutstackchange", ({ detail }) => {
  console.log(detail.open, detail.pinned, detail.source)
})
```

Use stable, unique IDs: the order and IDs determine consistent variation. The element accepts eight items. Duplicate entries and invalid IDs are ignored. Host CSS custom properties such as --pk-paper, --pk-blue, --pk-ink and --pk-muted can update the light palette. Preserve contrast and the visibility of focus.

A component building block is not a carousel or menu. If each item needs to navigate to a page, put a distinct link list next to the folder rather than making the decorative motion layer interactive.
