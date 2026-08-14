# Sprites — GM 8.1 Reference for WHDK

## Description in GM 8.1

Sprites are the visual images associated with objects. Every object can have one sprite assigned to it, which represents how the object looks in the game. Sprites can be single images or animated sequences (strips of sub-images that cycle frame by frame).

## Detailed Features

### Sprite Properties
- **Name**: Resource identifier (e.g., `spr_player`)
- **Width / Height**: Pixel dimensions of each sub-image
- **Origin (X, Y)**: The "anchor point" of the sprite, used for positioning and rotation. Default is (0,0) = top-left corner. Often set to center for rotation.
- **Sub-images**: A sprite can contain multiple frames (sub-images) for animation. Stored as a horizontal strip.
- **Image Speed**: Rate at which sub-images cycle (frames per game step). Default = 1.
- **Image Index**: Current sub-image being displayed (0-based).

### Collision Mask
- **Shape**: Precise, Rectangle, Disc, or Diamond
- **Bounding Box**: Left, Right, Top, Bottom — defines the collision area
- **Separate collision mask per sub-image** or shared across all

### Sprite Operations (built-in variables)
- `sprite_index` — Current sprite assigned to the instance
- `image_index` — Current sub-image frame
- `image_speed` — Animation speed (sub-images per step)
- `image_xscale` / `image_yscale` — Horizontal/vertical scaling
- `image_angle` — Rotation in degrees
- `image_alpha` — Transparency (0 = invisible, 1 = opaque)
- `image_blend` — Color blending applied to the sprite
- `sprite_width` / `sprite_height` — Read-only dimensions
- `sprite_xoffset` / `sprite_yoffset` — Origin offset

### Sprite Editor (in GM 8.1 IDE)
- Built-in pixel editor for creating/editing sprites
- Import from image files (PNG, BMP, GIF)
- Strip import: load a sheet and split into sub-images
- Transform tools: resize, rotate, mirror, shift
- Effects: colorize, fade, smooth, blur

---

## WHDK Equivalent: DT1 (draw_tex) Format

Instead of external image files, WHDK uses the **DT1 inline pixel art format** — a string encoding that stores sprite data directly in scene JSON files.

### DT1 Format Specification

```
DT1;<width>x<height>;<palette>;<pixel_data>
```

- **Header**: `DT1;` — format identifier
- **Dimensions**: `<width>x<height>;` — e.g., `16x16;`
- **Palette**: Comma-separated hex colors — e.g., `#ffffff,#613583;`
- **Pixel Data**: One character per pixel, left-to-right, top-to-bottom:
  - `.` = transparent (no pixel)
  - `0`–`9`, `a`–`z` = palette index (base-36, supports up to 36 colors)

### Example

```
DT1;16x16;#ffffff,#613583;.................0000000........0...............0.......
```

This encodes a 16×16 sprite with 2 colors (white, purple), where `0` = white pixels and `1` = purple pixels.

### Advantages over External Images
- No file I/O or asset loading pipeline
- Sprites serialize directly as strings in `.whdk.json` scene files
- Copy-pasteable between projects
- No CORS issues in browser
- Pixel-perfect rendering with `image-rendering: pixelated`

---

## What WHDK Needs to Implement

### SpriteComponent (`src/components/SpriteComponent.js`)
- `dt1Data` — The DT1 encoded string
- `originX`, `originY` — Anchor point (default: center)
- `scaleX`, `scaleY` — Display scale multiplier
- `angle` — Rotation in degrees
- `alpha` — Transparency (0–1)
- `visible` — Whether to render
- `imageSpeed` — Animation speed (for multi-frame DT1 strips)
- `imageIndex` — Current animation frame
- Inspector fields for all properties + a text area for DT1 paste

### SpriteRenderer integration
- Renderer2D must decode DT1 strings and draw them to canvas
- Cache decoded sprites as ImageData or off-screen canvas to avoid re-parsing every frame
- Respect origin, scale, angle, alpha during drawing

### Multi-frame Sprites
- Convention: multiple DT1 strings in an array, or a wider DT1 with `frameWidth` property
- `imageSpeed` cycles through frames each step

### Collision Mask from Sprite
- Optional: derive collision bounds from non-transparent pixels in DT1 data
- Or allow manual collision mask override via ColliderComponent (already exists)

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| External image files (.png, .bmp) | DT1 inline strings |
| Sprite editor in IDE | External pixel art tools → paste DT1 string |
| `sprite_index` variable | `SpriteComponent.dt1Data` |
| Sub-images in strip | Array of DT1 strings or segmented single DT1 |
| `image_blend` color mixing | Canvas `globalCompositeOperation` or tint shader |
| Collision mask shapes | ColliderComponent (already implemented) |
