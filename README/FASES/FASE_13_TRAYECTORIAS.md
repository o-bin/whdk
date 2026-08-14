# PHASE 13: Paths (Trayectorias)

## Objective
Allow entities to follow predefined routes — sequences of control points with speed variation, useful for enemy patrol patterns, moving platforms, and guided projectiles.

## GM 8.1 Reference
- [14_PATHS.md](../GM81_REF/14_PATHS.md) — Paths

## Files to Create/Modify

### [NEW] `src/components/PathComponent.js` (< 150 lines)
Path-following component:
- `points` — Array of { x, y, speed } control points
- `smooth` — Boolean for curve interpolation (catmull-rom spline)
- `closed` — Boolean, loop path
- `pathSpeed` — Base movement speed (pixels/sec)
- `endAction` — "stop", "restart", "reverse", "destroy"
- `absolute` — If true, points are world coordinates; if false, relative to entity start position
- `position` — Current position along path (0–1 normalized)
- `active` — Whether currently following
- `orientToPath` — Rotate entity to face movement direction
- `update(dt)` — Advance position, calculate interpolated (x, y), update TransformComponent

### [MODIFY] `src/rendering/Renderer2D.js`
- Draw path visualization in edit mode: dashed lines connecting points, circles at control points
- Only visible when entity with PathComponent is selected

### [MODIFY] `src/ui/InspectorPanel.js`
- Add PathComponent to COMPONENT_FACTORIES
- Point list editor: add/remove points, edit x/y/speed per point
- Path settings: smooth, closed, endAction, pathSpeed

### [MODIFY] `src/storage/SceneSerializer.js`
- Serialize/deserialize PathComponent (points array + settings)

## Acceptance Criteria
- [ ] Entity follows defined path during simulation
- [ ] Path visible as dashed line in edit mode
- [ ] Smooth (curved) and straight paths work
- [ ] End actions (stop, restart, reverse, destroy) work
- [ ] Orient-to-path rotates entity along movement direction
- [ ] Closed paths loop seamlessly
- [ ] Configurable from Inspector
- [ ] Save/load preserves path data
- [ ] All files < 150 lines

## Verification
Manual: Create entity → add PathComponent → define 4 points in a square → play → verify entity follows path.
