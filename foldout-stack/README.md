# Foldout Stack

A light folder disclosure. A layer of items peeks out behind the stable folder front, then a deterministic stagger lifts the pieces into a measured spread. [Standalone demo](demo.html) · [Integration guide](../docs/INTEGRATION.md).

## Embed

Copy the component folder into a project and load the module over HTTP.

```html
<script type="module" src="./foldout-stack/index.js"></script>
<pk-foldout-stack title-text="Design index" description="Shapes and methods"></pk-foldout-stack>
```

## API

| Name | Behavior |
| --- | --- |
| title-text, description | Folder title and supporting text. |
| presentation | tiles or chips; changes presentation without replacing data. |
| trigger | hover allows temporary mouse preview; click disables hover preview. Both support activation. |
| scatter | Decimal from 0 to 1; adjusts seeded spread character. |
| items | Property accepting up to eight stable IDs and labels, with optional built-in motif and tone or a same-origin photo URL with an optional contact-sheet crop. |
| open, value | Set the state silently from a host; read a frozen state snapshot. |
| foldoutstackchange | Composed, bubbling event with current state and change source. |

Item names appear when the disclosure is expanded. Visual copies are decorative, not buttons. Unknown motifs fall back to a framed drawing; labels are plain text. Reduced motion keeps the same content and open state without animating the transition.
