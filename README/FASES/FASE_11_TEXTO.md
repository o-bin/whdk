# PHASE 11: Text & Fonts

## Objective
Enable text rendering on entities so WHDK can display labels, scores, messages, and UI text in the game viewport.

## GM 8.1 Reference
- [04_FONTS.md](../GM81_REF/04_FONTS.md) — Fonts & Text
- [11_ACTIONS_DRAW.md](../GM81_REF/11_ACTIONS_DRAW.md) — Drawing Actions (text section)

## Files to Create/Modify

### [NEW] `src/components/TextComponent.js` (< 150 lines)
Per-entity text display:
- `text` — String to display
- `fontFamily` — CSS font (default: "monospace")
- `fontSize` — Pixels (default: 16)
- `fontWeight` — "normal" or "bold"
- `color` — Hex color (default: "#ffffff")
- `alpha` — Transparency (0–1)
- `halign` — "left", "center", "right"
- `valign` — "top", "middle", "bottom"
- `maxWidth` — Word wrap limit (0 = no wrap)
- `lineSpacing` — Pixel gap between lines

### [MODIFY] `src/rendering/Renderer2D.js`
- Render TextComponent using `ctx.fillText()`
- Apply font, color, alignment, alpha
- Handle word wrapping when maxWidth > 0
- Apply entity transform (position, rotation, scale)

### [MODIFY] `src/ui/InspectorPanel.js`
- Add TextComponent to COMPONENT_FACTORIES

### [MODIFY] `src/storage/SceneSerializer.js`
- Serialize/deserialize TextComponent

## Acceptance Criteria
- [ ] TextComponent renders text at entity position
- [ ] Font family, size, color, alignment configurable from Inspector
- [ ] Word wrapping works with maxWidth
- [ ] Text respects entity transform (position, rotation, scale)
- [ ] Save/load preserves text data
- [ ] All files < 150 lines

## Verification
Manual: Create entity → add TextComponent → set text to "Hello WHDK" → verify text renders on canvas.
