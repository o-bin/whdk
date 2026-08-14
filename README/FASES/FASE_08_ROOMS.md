# PHASE 8: Multiple Rooms (Scenes)

## Objective
Enable multi-scene support so WHDK can have multiple rooms/levels with navigation between them, like GM 8.1's room system.

## GM 8.1 Reference
- [12_ROOMS.md](../GM81_REF/12_ROOMS.md) — Rooms

## Files to Create/Modify

### [MODIFY] `src/ecs/Scene.js`
Add room-like properties:
- `width`, `height` — Room dimensions (default: 800, 600)
- `speed` — Target FPS for this scene (default: 60)
- `persistent` — Boolean, remember state on re-entry
- `backgroundColor` — Hex color for canvas clear (default: "#000000")
- `caption` — Display name
- `order` — Numeric position for next/previous navigation

### [MODIFY] `src/ecs/SceneManager.js`
Multi-scene management:
- `scenes` — Ordered Map of name → Scene
- `addScene(scene)` / `removeScene(name)` — Register/unregister
- `goToScene(name)` — Switch active scene
- `goToNextScene()` / `goToPreviousScene()` — Navigate by order
- `restartScene()` — Reload from snapshot
- `getSceneList()` — Return ordered list for UI
- Handle persistent scenes (save state on leave, restore on re-enter)
- Emit events: `scene:leaving`, `scene:entering`, `scene:started`

### [NEW] `src/ui/SceneListPanel.js` (< 150 lines)
UI panel showing all registered scenes:
- List of scenes with names and order
- Click to switch active scene (edit mode only)
- Buttons: + Add Scene, Rename, Delete, Reorder (up/down)
- Highlight current active scene
- Set starting scene indicator

### [MODIFY] `src/ui/Workbench.js`
- Add SceneListPanel to the layout
- Wire scene selection to SceneManager

### [MODIFY] `src/ui/Toolbar.js`
- Add scene navigation buttons (Next Room / Previous Room) or dropdown
- Show current scene name

### [MODIFY] `src/rendering/Renderer2D.js`
- Use Scene.width/height for canvas clear area
- Use Scene.backgroundColor for clear color

### [MODIFY] `src/storage/SceneSerializer.js`
- Support serializing/deserializing multiple scenes
- Format: { scenes: [...], startScene: "name" }
- Or separate files with manifest

## Acceptance Criteria
- [ ] Can create multiple scenes in the Workbench
- [ ] Can switch between scenes in edit mode
- [ ] Scene navigation works during simulation (next/previous/goto)
- [ ] Each scene has independent width, height, backgroundColor
- [ ] Persistent scenes remember entity state on re-entry
- [ ] Save/load preserves all scenes
- [ ] All files < 150 lines

## Verification
```bash
wc -l src/ui/SceneListPanel.js src/ecs/SceneManager.js src/ecs/Scene.js
```
Manual: Create 3 scenes → place different entities in each → simulate → navigate between them.
