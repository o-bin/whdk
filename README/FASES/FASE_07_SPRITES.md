# PHASE 7: DT1 Sprite System

## Objective
Implement the DT1 (draw_tex) sprite rendering system so entities can display pixel art from inline encoded strings instead of geometric shapes only.

## GM 8.1 Reference
- [01_SPRITES.md](../GM81_REF/01_SPRITES.md) — Sprites

## DT1 Format Reference
See `/draw_tex_viewer/index.html` for the existing DT1 decoder implementation.

Format: `DT1;<width>x<height>;<palette>;<pixel_data>`

## Files to Create/Modify

### [NEW] `src/components/SpriteComponent.js` (< 150 lines)
Per-entity sprite component:
- `dt1Data` — The DT1 encoded string (main data)
- `originX`, `originY` — Anchor point relative to sprite dimensions (0–1, default: 0.5 = center)
- `scaleMultiplier` — Display scale (default: 1, use higher values for pixel-art upscaling)
- `alpha` — Transparency (0–1)
- `visible` — Whether to render (default: true)
- `flipH`, `flipV` — Horizontal/vertical flip booleans
- Inspector: textarea for DT1 paste + numeric fields for origin/scale/alpha

### [NEW] `src/rendering/DT1Decoder.js` (< 150 lines)
Standalone DT1 string decoder and cache:
- `decode(dt1String)` — Parse DT1 into { width, height, palette, pixels }
- `renderToCanvas(dt1String, scale)` — Return an OffscreenCanvas or ImageData with rendered pixels
- `cache` — Map of dt1String → rendered canvas (avoid re-parsing each frame)
- `clearCache()` — Release cached canvases

### [MODIFY] `src/rendering/Renderer2D.js`
- Import DT1Decoder
- When rendering an entity with SpriteComponent, draw the decoded sprite instead of ShapeComponent
- Apply TransformComponent: position, rotation, scale
- Apply SpriteComponent: origin offset, alpha, flip
- Priority: SpriteComponent > ShapeComponent (if both exist, draw sprite)

### [MODIFY] `src/ui/InspectorPanel.js`
- Add SpriteComponent to COMPONENT_FACTORIES
- Render textarea for DT1 string input
- Preview thumbnail of decoded sprite in Inspector (optional)

### [MODIFY] `src/storage/SceneSerializer.js`
- Serialize/deserialize SpriteComponent (dt1Data as string field)

## Acceptance Criteria
- [ ] Pasting a DT1 string into SpriteComponent renders the pixel art on the viewport
- [ ] Sprite respects entity position, rotation, and scale
- [ ] Decoded sprites are cached (no re-parsing per frame)
- [ ] SpriteComponent overrides ShapeComponent for rendering
- [ ] Origin point works correctly (rotation around anchor)
- [ ] Flip horizontal/vertical works
- [ ] Save/load scene preserves DT1 sprite data
- [ ] All files < 150 lines

## Verification
```bash
wc -l src/components/SpriteComponent.js src/rendering/DT1Decoder.js
```
Manual: Create entity → add SpriteComponent → paste DT1 string → verify sprite appears on canvas.
