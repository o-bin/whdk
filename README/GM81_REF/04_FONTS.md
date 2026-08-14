# Fonts & Text — GM 8.1 Reference for WHDK

## Description in GM 8.1

Font resources define text styles for drawing text on screen. GM 8.1 used system fonts (installed on the computer) which were rasterized at a specific size and stored as a resource. Text could be drawn in the Draw event using draw actions or GML functions.

## Detailed Features

### Font Properties
- **Name**: Resource identifier (e.g., `fnt_score`)
- **Font Family**: System font name (e.g., "Arial", "Courier New")
- **Size**: Point size
- **Bold / Italic**: Style flags
- **Character Range**: Which characters to include (default: 32–127 ASCII)
- **Anti-aliasing**: Smoothing level (0 = none, 1–3 = increasing smoothness)

### Text Drawing Functions
- `draw_text(x, y, string)` — Draw text at position
- `draw_text_ext(x, y, string, sep, w)` — Draw with line separation and max width (word wrap)
- `draw_text_color(x, y, string, c1, c2, c3, c4, alpha)` — Draw with gradient colors
- `draw_text_transformed(x, y, string, xscale, yscale, angle)` — Draw scaled/rotated
- `draw_set_font(font)` — Set the current font
- `draw_set_color(color)` — Set the drawing color
- `draw_set_halign(align)` — Horizontal alignment: `fa_left`, `fa_center`, `fa_right`
- `draw_set_valign(align)` — Vertical alignment: `fa_top`, `fa_middle`, `fa_bottom`
- `string_width(string)` — Width of string in pixels with current font
- `string_height(string)` — Height of string in pixels with current font

### Text in DnD Actions
- **Draw Score**: Draws the score variable at a position with caption
- **Draw Health**: Draws the health bar
- **Draw Lives**: Draws the lives count with optional sprite

---

## WHDK Current Status

❌ No text rendering system exists. The Renderer2D only draws geometric shapes and collision wireframes.

---

## What WHDK Needs to Implement

### TextComponent (`src/components/TextComponent.js`)
- `text` — The string to display
- `fontFamily` — CSS font family (default: "monospace")
- `fontSize` — Size in pixels (default: 16)
- `fontWeight` — "normal" or "bold"
- `fontStyle` — "normal" or "italic"
- `color` — Text color (hex, default: "#ffffff")
- `alpha` — Transparency (0–1)
- `halign` — "left", "center", "right"
- `valign` — "top", "middle", "bottom"
- `maxWidth` — Optional max width for word wrapping (0 = no limit)
- `lineSpacing` — Pixels between lines (default: auto)
- Inspector fields for all properties

### Renderer2D Integration
- Use `ctx.font`, `ctx.fillStyle`, `ctx.textAlign`, `ctx.textBaseline` for native canvas text
- Apply transform (position, rotation, scale) from TransformComponent
- Word wrap implementation when `maxWidth > 0`
- Canvas 2D text rendering is native and performant — no need for bitmap fonts

### Font Resource Management (optional, future)
- Web fonts loaded via `@font-face` or Google Fonts URL
- FontManager to preload and track available fonts
- For now, rely on browser-available fonts (monospace, sans-serif, serif)

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| Font resources (rasterized system fonts) | CSS font families (native Canvas 2D text) |
| `draw_text(x, y, string)` | TextComponent + Renderer2D |
| `draw_set_font(font)` | TextComponent.fontFamily per entity |
| `draw_set_halign/valign` | TextComponent.halign / .valign |
| `draw_text_ext` (word wrap) | TextComponent.maxWidth |
| `draw_text_transformed` | TransformComponent.rotation + scale |
| Bitmap font rendering | Canvas `ctx.fillText()` (vector, scalable) |
