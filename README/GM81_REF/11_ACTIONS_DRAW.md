# Drawing Actions — GM 8.1 Reference for WHDK

## Description in GM 8.1

Drawing actions control what appears on screen. In GM 8.1, all custom drawing must happen inside the **Draw event**. If no Draw event is defined, the engine automatically draws the assigned sprite. Adding a Draw event overrides this default, giving full control over rendering.

## Detailed Features

### Drawing State
- `draw_set_color(color)` — Set current drawing color
- `draw_set_alpha(alpha)` — Set current transparency (0–1)
- `draw_set_font(font)` — Set current font for text drawing
- `draw_set_halign(align)` — Horizontal text alignment (left/center/right)
- `draw_set_valign(align)` — Vertical text alignment (top/middle/bottom)

### Sprite Drawing
- `draw_self()` — Draw the instance's sprite at its position (default behavior)
- `draw_sprite(sprite, subimg, x, y)` — Draw a specific sprite at position
- `draw_sprite_ext(sprite, subimg, x, y, xscale, yscale, rot, color, alpha)` — Draw with full transform
- `draw_sprite_stretched(sprite, subimg, x, y, w, h)` — Stretch sprite to fit dimensions
- `draw_sprite_part(sprite, subimg, left, top, width, height, x, y)` — Draw a sub-region of a sprite
- `draw_sprite_tiled(sprite, subimg, x, y)` — Tile sprite across the view

### Shape Drawing
- `draw_rectangle(x1, y1, x2, y2, outline)` — Draw rectangle, filled or outline
- `draw_circle(x, y, r, outline)` — Draw circle
- `draw_ellipse(x1, y1, x2, y2, outline)` — Draw ellipse
- `draw_line(x1, y1, x2, y2)` — Draw line
- `draw_line_width(x1, y1, x2, y2, w)` — Line with specific width
- `draw_point(x, y)` — Draw single pixel
- `draw_triangle(x1, y1, x2, y2, x3, y3, outline)` — Draw triangle
- `draw_roundrect(x1, y1, x2, y2, outline)` — Rounded rectangle
- `draw_arrow(x1, y1, x2, y2, size)` — Arrow shape

### Color Variants
Most shapes have `_color` versions for gradient fills:
- `draw_rectangle_color(x1, y1, x2, y2, c1, c2, c3, c4, outline)`
- `draw_circle_color(x, y, r, c1, c2, outline)`
- etc.

### Text Drawing
- `draw_text(x, y, string)` — Draw text
- `draw_text_ext(x, y, string, sep, w)` — With line height and word wrap
- `draw_text_color(x, y, string, c1, c2, c3, c4, alpha)` — Gradient text
- `draw_text_transformed(x, y, string, xscale, yscale, angle)` — Transformed text

### Background Drawing
- `draw_background(bg, x, y)` — Draw a background image
- `draw_background_ext(bg, x, y, xscale, yscale, rot, color, alpha)` — With transforms
- `draw_background_stretched(bg, x, y, w, h)` — Stretch to dimensions
- `draw_background_tiled(bg, x, y)` — Tile across view

### Surface Drawing (advanced)
- Surfaces are off-screen render targets
- Draw to a surface, then draw the surface to screen
- Used for effects like blur, glow, lighting
- Lower priority for WHDK

### DnD Draw Actions
- **Draw Sprite**: Draw a sprite at position with transform options
- **Draw Background**: Draw a background image
- **Draw Text**: Draw text string at position
- **Draw Scaled Text**: Draw with x/y scale and angle
- **Draw Rectangle**: Draw filled or outline rectangle
- **Set Color**: Change drawing color
- **Set Font**: Change current font

---

## WHDK Current Status

⚠️ **Partial**:
- `Renderer2D` draws shapes (rectangles, circles) from `ShapeComponent`
- Draws collision wireframes
- Draws selection gizmos
- No text drawing
- No sprite/DT1 drawing yet
- No custom draw event per entity
- No drawing state management (color, alpha, font)

---

## What WHDK Needs to Implement

### Renderer2D Enhancements
Extend existing Renderer2D to support:

#### DT1 Sprite Rendering
- Decode DT1 string → render pixels via `ctx.fillRect` per pixel (cached to off-screen canvas)
- Apply transform: position, scale, rotation, alpha from TransformComponent
- Cache decoded sprites to avoid re-parsing each frame

#### Shape Drawing Expansion
- Current: rectangles, circles
- Add: ellipses, lines, triangles, rounded rectangles, arrows
- Support outline vs filled mode
- Color per vertex (gradient fills) via canvas gradient API

#### Text Rendering
- `ctx.fillText()` with font, color, alignment settings
- Word wrap calculation for `maxWidth`
- Handled via TextComponent (see 04_FONTS.md)

#### Drawing State per Entity
- If entity has a custom Draw event (future event system), Renderer calls entity-specific draw logic
- Default: draw sprite or shape as configured in components

### DrawComponent (future, optional)
For advanced custom drawing per entity:
- `drawShapes` — Array of shape definitions (rect, circle, line, etc.)
- Each shape: type, position (relative to entity), size, color, outline, alpha
- Allows entities to have complex visual compositions beyond a single sprite/shape
- Configurable from Inspector

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| Draw event per object | Future: custom draw flag on entity |
| `draw_self()` | Renderer2D default behavior (draw ShapeComponent or SpriteComponent) |
| `draw_sprite()` | Renderer2D.drawDT1(dt1Data, x, y, ...) |
| `draw_rectangle/circle/line` | Renderer2D shape methods (partially exists) |
| `draw_text()` | ctx.fillText via TextComponent |
| `draw_set_color/alpha/font` | Per-component properties (color, alpha, fontFamily) |
| Surfaces | Off-screen canvas (advanced, future) |
| Color gradients | Canvas gradient API |
