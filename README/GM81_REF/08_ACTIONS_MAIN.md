# Main Actions — GM 8.1 Reference for WHDK

## Description in GM 8.1

Main actions are the most commonly used game operations: creating and destroying instances, changing sprites, controlling sounds, setting alarms, and transitioning between rooms. These are split across "Main 1" and "Main 2" tabs in the action library.

## Detailed Features

### Main 1 Actions

#### Instance Management
- **Create Instance**: Create a new instance of a specified object at position (x, y). Options: relative position.
- **Create Instance with Motion**: Create instance at (x, y) with initial speed and direction.
- **Create Random**: Create an instance of one randomly chosen object from up to 4 options.
- **Destroy Instance**: Remove the current instance (triggers Destroy event).
- **Change Instance**: Transform the current instance into a different object type. Options: perform Create/Destroy events or not.

#### Sprite Control
- **Change Sprite**: Set the instance's sprite to a different sprite resource. Parameters: sprite, subimage (frame), speed.
- **Transform Sprite**: Set image_xscale, image_yscale, and image_angle.
- **Color Sprite**: Set image_blend color and image_alpha transparency.

#### Sound Control (skipped per user request)

#### Room Transitions
- **Go to Next Room**: Transition to the next room in the resource tree. Parameter: transition effect.
- **Go to Previous Room**: Transition to the previous room.
- **Go to Room**: Jump to a specific room resource.
- **Restart Room**: Reload the current room from scratch.
- **If Next Room Exists**: Conditional check.
- **If Previous Room Exists**: Conditional check.

### Main 2 Actions

#### Alarm Control
- **Set Alarm**: Set alarm[n] to a number of steps. When it counts to 0, the Alarm event fires.
- Parameters: which alarm (0–11), number of steps, relative flag.

#### Timing
- **Sleep**: Pause game execution for a specified number of milliseconds (blocking).
- **Set Timeline**: Assign a timeline resource to the instance.
- **Set Timeline Position**: Jump to a specific moment in the timeline.
- **Set Timeline Speed**: Change the playback speed of the timeline.
- **Start/Stop Timeline**: Control timeline execution.

#### Display
- **Set Caption**: Change the window title text. Supports variables like score, lives, health.
- **Show Message**: Display a popup dialog with a message string.
- **Show Video**: Play a video file (rarely used).

---

## WHDK Current Status

⚠️ **Partial**:
- Entity creation/destruction exists via HierarchyPanel and Scene methods
- No runtime instance creation from within simulation (no `instance_create` equivalent during gameplay)
- No sprite system yet (DT1 planned)
- No alarm system
- No room transitions (single scene)
- No timeline system

---

## What WHDK Needs to Implement

### Runtime Instance Creation
- `scene.createEntityAt(templateName, x, y)` — Create entity during simulation
- `scene.createEntityWithMotion(templateName, x, y, speed, direction)` — With initial velocity
- `entity.destroy()` — Trigger destroy event and remove from scene
- These must work during the update loop (deferred to end of frame to avoid iterator invalidation)

### Alarm System
- `AlarmComponent` or extend `EventSystemComponent`:
  - 12 alarm slots (alarm[0] through alarm[11])
  - Each alarm is a step counter that decrements by 1 each frame
  - When reaching 0, fires the corresponding alarm event
  - Setting to -1 disables the alarm
  - Inspector: show alarm values, allow manual setting

### Room/Scene Transitions
- `sceneManager.goToNextScene()`
- `sceneManager.goToPreviousScene()`
- `sceneManager.goToScene(sceneName)`
- `sceneManager.restartScene()`
- Scene ordering in the resource list
- Persistent entities survive transitions
- Creation code per scene

### Deferred Actions Queue
- GM applies instance creation/destruction at safe points in the step cycle
- WHDK needs a deferred action queue in Scene:
  - `scene._pendingCreations` — entities to add at end of frame
  - `scene._pendingDestructions` — entities to remove at end of frame
  - Flushed between update and render phases

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| `instance_create(x, y, obj)` | scene.createEntityAt(template, x, y) |
| `instance_destroy()` | entity.destroy() (deferred) |
| `alarm[n] = steps` | AlarmComponent.set(n, steps) |
| `sprite_index = spr` | SpriteComponent.dt1Data = newDT1 |
| `image_xscale`, `image_angle` | TransformComponent.scale, .rotation |
| Room transitions | SceneManager navigation methods |
| `Change Instance` (morph type) | Swap all components (complex, lower priority) |
| `Sleep` (blocking pause) | Not recommended for web — use alarms instead |
