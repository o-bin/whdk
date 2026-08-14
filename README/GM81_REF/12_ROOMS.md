# Rooms — GM 8.1 Reference for WHDK

## Description in GM 8.1

Rooms are the levels, screens, or areas of a game. Every game must have at least one room. Rooms have dimensions, a speed setting, backgrounds, views, and contain placed instances of objects. The game progresses by transitioning between rooms.

## Detailed Features

### Room Properties
- **Name**: Resource identifier (e.g., `room_level1`)
- **Caption**: Window title text displayed during gameplay
- **Width / Height**: Room dimensions in pixels (can be larger or smaller than the window)
- **Speed**: Steps per second — controls how fast the game runs in this room (default: 30)
- **Persistent**: If true, the room remembers instance positions and states when returning to it
- **Creation Code**: GML code executed once when the room starts (EXCLUDED — no scripting)

### Room Order
- Rooms have a defined order in the resource tree
- `room_goto_next()` / `room_goto_previous()` follow this order
- The first room in the list is the starting room

### Instance Placement
- In the Room Editor, click to place instances of objects at specific positions
- Each placed instance can have **Creation Code** (per-instance initialization — EXCLUDED)
- Instances are stored as: object type, x, y, and optional creation code

### Room Background Settings (per room, up to 8 layers)
- See [03_BACKGROUNDS.md](./03_BACKGROUNDS.md) for full details
- Background color when no image is set
- 8 background/foreground layers with tiling and scrolling

### Room View Settings (per room, up to 8 views)
- See [13_VIEWS.md](./13_VIEWS.md) for full details
- Camera position and size in the room
- Viewport position and size on screen
- Object to follow

### Room Functions
- `room` — Current room index
- `room_width` / `room_height` — Current room dimensions
- `room_speed` — Steps per second for current room
- `room_caption` — Window title string
- `room_persistent` — Whether current room is persistent
- `room_first` / `room_last` — First and last room indices
- `room_count` — Total number of rooms
- `room_goto(room)` — Go to a specific room
- `room_goto_next()` — Go to next room in order
- `room_goto_previous()` — Go to previous room
- `room_restart()` — Restart current room
- `room_exists(room)` — Check if a room resource exists
- `game_end()` — End the game
- `game_restart()` — Restart the entire game

### Room Transitions
GM 8.1 included built-in visual transitions between rooms:
- None, Create from left/right/top/bottom/center, Shift, Interlace, Push, Rotate, Blend, Fade
- Applied when changing rooms via goto actions

---

## WHDK Current Status

⚠️ **Partial**:
- `Scene` exists — holds entities, supports snapshots, creation/removal
- `SceneManager` exists — manages active scene, emits scene events
- Only ONE scene at a time — no multi-scene management
- No scene ordering, no navigation (next/previous/goto)
- No per-scene dimensions, speed, or background
- Scene serialization exists (save/load .whdk.json)

---

## What WHDK Needs to Implement

### Scene Enhancements
Add properties to existing Scene class:
- `width` / `height` — Room dimensions (default: 800×600, configurable)
- `speed` — Steps per second (default: 60)
- `persistent` — Remember state when leaving
- `backgroundColor` — Hex color for clear color
- `caption` — Display name / title
- `order` — Numeric order for next/previous navigation

### SceneManager Multi-Scene Support
- `scenes` — Ordered array/map of all scenes
- `addScene(scene)` — Register a new scene
- `removeScene(name)` — Remove a scene
- `goToScene(name)` — Transition to a named scene
- `goToNextScene()` — Go to next scene in order
- `goToPreviousScene()` — Go to previous scene
- `restartScene()` — Reload current scene from snapshot
- `getCurrentScene()` — Already exists as getActiveScene()
- Handle persistent scenes (preserve state) vs non-persistent (reset on re-entry)

### Scene Transition Events
Via EventBus:
- `"scene:leaving"` — Before leaving current scene
- `"scene:entering"` — Before entering new scene
- `"scene:started"` — After new scene is fully loaded
- Room Start / Room End events on entities

### UI: Scene List Panel
- New panel or extension of HierarchyPanel showing all scenes
- Add/remove/reorder scenes
- Click to switch active scene (in edit mode)
- Set starting scene
- Per-scene properties editable in Inspector

### Serialization Updates
- Scene file format must support multiple scenes
- Option A: Single `.whdk.json` file containing all scenes
- Option B: Separate `.whdk.json` per scene with a manifest file
- Persistent scene state saved/restored on transitions

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| Room resource | Scene object |
| Room Editor (visual placement) | Workbench + Inspector (exists) |
| `room_goto(room)` | sceneManager.goToScene(name) |
| `room_goto_next/previous` | sceneManager.goToNextScene/Previous() |
| `room_restart()` | sceneManager.restartScene() |
| Room speed (steps/sec) | Scene.speed (configurable FPS) |
| Room dimensions | Scene.width / Scene.height |
| Room Creation Code | EXCLUDED (no scripting) — use entity Create events |
| Room persistence | Scene.persistent flag |
| Room transitions (visual effects) | Future: CSS/Canvas transition animations |
| Instance placement in Room Editor | Entity creation via HierarchyPanel (exists) |
| `game_end()` | Engine.stop() or window close |
| `game_restart()` | sceneManager.goToScene(firstScene) + full reset |
