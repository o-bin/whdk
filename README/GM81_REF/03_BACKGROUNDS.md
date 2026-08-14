# Backgrounds — GM 8.1 Reference for WHDK

## Description in GM 8.1

Backgrounds are images used as the visual backdrop of rooms. Unlike sprites, backgrounds don't have animation frames or collision masks — they are purely decorative. Each room can have up to 8 background layers.

## Detailed Features

### Background Properties
- **Name**: Resource identifier (e.g., `bg_sky`)
- **Image**: A single image (PNG, BMP)
- **Use as Tileset**: If enabled, the background is treated as a tileset grid for tile-based levels
- **Tile Width / Tile Height**: Size of each tile in the tileset

### Room Background Settings (per room, up to 8 layers)
- **Visible**: Whether this background layer is drawn
- **Foreground**: If true, drawn in front of instances instead of behind
- **Background Image**: Which background resource to use
- **Color**: Solid background color (used when no image is set)
- **Horizontal Tile / Vertical Tile**: Repeat the image to fill the room
- **Horizontal Speed / Vertical Speed**: Scrolling speed (for parallax effects)
- **X Offset / Y Offset**: Starting position offset
- **Stretch**: Stretch background to fill the room dimensions

### Background Functions
- `background_index[0..7]` — Background assigned to each layer
- `background_visible[0..7]` — Visibility of each layer
- `background_x[0..7]` / `background_y[0..7]` — Position offset
- `background_hspeed[0..7]` / `background_vspeed[0..7]` — Scroll speed
- `background_htiled[0..7]` / `background_vtiled[0..7]` — Tiling flags

---

## WHDK Current Status

❌ No background system exists. The canvas renders with a plain clear color.

---

## What WHDK Needs to Implement

### BackgroundComponent or Scene-level Background Config
- Since WHDK uses an ECS model, backgrounds could be:
  - **Option A**: Scene-level property (array of background layers on the Scene object)
  - **Option B**: Special background entities with a BackgroundComponent

- Recommended: **Option A** (scene-level), since backgrounds are room properties in GM 8.1

### Background Layer Properties
- `visible` — Boolean
- `isForeground` — Draw in front of entities
- `color` — Solid fill color (hex)
- `dt1Data` — Optional DT1 pixel art pattern for the background
- `tileH` / `tileV` — Horizontal/vertical tiling booleans
- `scrollSpeedX` / `scrollSpeedY` — Parallax scroll speed
- `offsetX` / `offsetY` — Position offset
- `stretch` — Stretch to fill room

### Renderer2D Integration
- Draw background layers before entities (or after, if foreground)
- Handle tiling by repeating the decoded DT1 pattern
- Apply scroll offset based on time or camera position

### Tileset Support (future)
- Parse a DT1 image as a grid of tiles
- Tile map editor in the UI for placing tiles
- This is an advanced feature, lower priority

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| External image files | DT1 inline patterns or solid colors |
| 8 background layers per room | Array of background configs on Scene |
| Parallax scrolling | ScrollSpeedX/Y applied per frame |
| Tileset backgrounds | Future: DT1 grid parsing |
| `background_color` | Scene.backgroundColor property |
