# Views & Camera — GM 8.1 Reference for WHDK

## Description in GM 8.1

Views allow you to show only a portion of the room on screen. This is essential for rooms larger than the game window — the view acts as a camera that can follow an object, creating scrolling gameplay. GM 8.1 supports up to 8 simultaneous views (split-screen).

## Detailed Features

### View System Activation
- `view_enabled` — Global boolean. If false, the entire room is shown (no views). Must be true to use views.
- Views are defined per room in the Room Editor's Views tab.

### View Properties (per view, index 0–7)
- `view_visible[n]` — Whether this view is active
- `view_xview[n]` / `view_yview[n]` — Position of the view in the room (top-left corner)
- `view_wview[n]` / `view_hview[n]` — Width and height of the view area in the room
- `view_xport[n]` / `view_yport[n]` — Position of the viewport on the game window
- `view_wport[n]` / `view_hport[n]` — Width and height of the viewport on screen
- `view_angle[n]` — Rotation of the view in degrees
- `view_object[n]` — Object to follow with the camera
- `view_hborder[n]` / `view_vborder[n]` — Horizontal/vertical border around the followed object (camera starts moving when object gets this close to the edge)
- `view_hspeed[n]` / `view_vspeed[n]` — Maximum speed the view can move to follow the object (-1 = instant)

### How Following Works
1. The view tracks `view_object` (the first instance of that object type)
2. The object can move freely within the border area without the camera moving
3. When the object reaches the border threshold, the camera scrolls to keep the object in view
4. Camera movement is limited by `view_hspeed` / `view_vspeed` for smooth following
5. The view is clamped to room boundaries (0,0) to (room_width - view_wview, room_height - view_hview)

### View vs Viewport
- **View** = the rectangle within the ROOM that the camera sees
- **Viewport** = the rectangle on the GAME WINDOW where the view is displayed
- If view size ≠ viewport size, the image is scaled
- Multiple viewports enable split-screen (e.g., two 400×600 viewports side by side)

### Common Patterns
- Single view following player: view 0 follows obj_player with borders
- Minimap: small second viewport showing a zoomed-out view of the full room
- Split-screen: two views, each following a different player
- Cinematic: change view position/size for cutscenes

---

## WHDK Current Status

❌ **Not implemented**. Canvas renders the full scene at fixed 800×600 with no camera system.

---

## What WHDK Needs to Implement

### CameraComponent or Scene-level Camera Config

#### Option A: Scene-level Camera (recommended for initial implementation)
- `camera` property on Scene:
  - `x`, `y` — Camera position in the scene (top-left of view)
  - `viewWidth`, `viewHeight` — Size of the view area in the scene
  - `portWidth`, `portHeight` — Size of the viewport on canvas (= canvas dimensions)
  - `followEntity` — Entity ID to follow (or null)
  - `borderH`, `borderV` — Follow border thresholds
  - `maxSpeedH`, `maxSpeedV` — Max camera scroll speed (-1 = instant)
  - `angle` — Camera rotation
  - `zoom` — Zoom level (derived from view vs viewport size ratio)

#### Option B: CameraEntity with CameraComponent (for multi-camera support)
- Dedicated camera entities placed in the scene
- Each has a CameraComponent with view/viewport properties
- Renderer iterates over all active cameras

### Renderer2D Camera Integration
- Before drawing, apply camera transform:
  ```
  ctx.save();
  ctx.translate(-camera.x, -camera.y);
  ctx.scale(portWidth / viewWidth, portHeight / viewHeight);
  // ... draw all entities ...
  ctx.restore();
  ```
- Only draw entities within the view bounds (frustum culling for performance)
- HUD/UI elements drawn AFTER camera transform is restored (screen-space)

### Camera Following Logic (update each frame)
```
if (followEntity) {
  targetX = entity.x - viewWidth/2
  targetY = entity.y - viewHeight/2
  // Apply border threshold
  // Clamp speed
  // Clamp to room boundaries
  camera.x = lerp(camera.x, targetX, speed)
  camera.y = lerp(camera.y, targetY, speed)
}
```

### Inspector Integration
- Camera settings editable in a scene properties panel
- Dropdown to select follow target entity
- Numeric fields for view dimensions, borders, speeds
- Visual indicator of camera bounds in the viewport (dashed rectangle)

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| 8 views per room | Start with 1 camera per scene, expand later |
| `view_xview/yview` | camera.x / camera.y |
| `view_wview/hview` | camera.viewWidth / camera.viewHeight |
| `view_xport/yport/wport/hport` | Canvas dimensions (single viewport initially) |
| `view_object[n]` | camera.followEntity |
| `view_hborder/vborder` | camera.borderH / camera.borderV |
| `view_hspeed/vspeed` | camera.maxSpeedH / camera.maxSpeedV |
| `view_angle` | camera.angle (canvas rotation transform) |
| Split-screen (multiple viewports) | Future: multiple camera entities |
| View clamped to room bounds | Clamp camera to Scene.width/height |
