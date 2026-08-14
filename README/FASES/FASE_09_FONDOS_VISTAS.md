# PHASE 9: Backgrounds & Views (Camera)

## Objective
Add room backgrounds (solid colors, DT1 patterns with tiling) and a camera/view system for scrollable rooms larger than the viewport.

## GM 8.1 Reference
- [03_BACKGROUNDS.md](../GM81_REF/03_BACKGROUNDS.md) — Backgrounds
- [13_VIEWS.md](../GM81_REF/13_VIEWS.md) — Views & Camera

## Files to Create/Modify

### [NEW] `src/rendering/CameraSystem.js` (< 150 lines)
Camera controller:
- `x`, `y` — Camera position in the scene
- `viewWidth`, `viewHeight` — Size of visible area in the scene
- `followEntity` — Entity ID to track (or null)
- `borderH`, `borderV` — Dead zone around followed entity
- `maxSpeed` — Max camera movement speed (-1 = instant)
- `update(dt, scene)` — Follow logic with clamping to scene bounds
- `getTransform()` — Returns translation values for Renderer2D

### [NEW] `src/components/BackgroundComponent.js` (< 150 lines)
Scene-level background configuration (attached to a special background entity or scene property):
- `color` — Solid fill color
- `dt1Data` — Optional DT1 pattern
- `tileH`, `tileV` — Tiling booleans
- `scrollSpeedX`, `scrollSpeedY` — Parallax scroll speed
- `isForeground` — Draw in front of entities
- `depth` — Layer order

### [MODIFY] `src/rendering/Renderer2D.js`
- Apply camera transform before drawing entities
- Draw backgrounds before entities (or after for foregrounds)
- Handle tiling of DT1 patterns
- Frustum culling: skip entities outside camera view

### [MODIFY] `src/ecs/Scene.js`
- Add `camera` property (CameraSystem instance)
- Add `backgrounds` array for background layers

### [MODIFY] `src/ui/InspectorPanel.js`
- Add BackgroundComponent to COMPONENT_FACTORIES
- Scene-level camera settings (follow target dropdown, view dimensions)

## Acceptance Criteria
- [ ] Scene has a configurable background color
- [ ] Camera follows a designated entity with configurable dead zone
- [ ] Camera clamps to scene boundaries
- [ ] Rooms larger than viewport scroll correctly
- [ ] DT1 backgrounds tile when enabled
- [ ] All files < 150 lines

## Verification
Manual: Create a 1600×1200 scene → place entity with keyboard control → set camera to follow → play → verify scrolling.
