# Specimen Loupe

A dependency-free magnifier that samples the same image shown behind the lens. [Standalone demo](demo.html).

Load index.js as an ES module and insert a pk-specimen-loupe element with an src URL and descriptive alt. The stage initially reserves a 3:2 frame and adjusts to the artwork’s native aspect ratio after loading. Use 3:2 artwork to avoid layout shift. Retain index.js and engine.mjs together when copying source.

Mouse hover previews detail. Tap once to inspect at a point, or activate Inspect before dragging on touch to avoid intercepting regular page scroll. Focus the image and use arrow keys to move the lens (hold Shift for larger steps, or toggle with Enter or Space); use the native zoom slider to change magnification. Escape or Reset closes and recenters it. The glass reacts immediately, including in reduced-motion mode.

The read-only value property provides normalized x, y, zoom, and active. A bubbling, composed specimenloupechange event reports discrete interactions with their source; pointer previews do not emit on every frame. The component does not persist or upload anything. Use locally hosted images to avoid external requests.
