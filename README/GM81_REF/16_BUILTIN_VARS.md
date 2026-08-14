# Built-in Variables — GM 8.1 Reference for WHDK

## Description in GM 8.1

GM 8.1 provides a large set of built-in variables that are automatically available on every instance and globally. These variables control position, movement, appearance, identity, and game state without needing to declare them.

## Instance Variables (per object instance)

### Position & Movement
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `x` | float | Horizontal position | TransformComponent.position.x ✅ |
| `y` | float | Vertical position | TransformComponent.position.y ✅ |
| `xprevious` | float | X position in previous step | ❌ Missing |
| `yprevious` | float | Y position in previous step | ❌ Missing |
| `xstart` | float | X position when created | ❌ Missing (snapshot partial) |
| `ystart` | float | Y position when created | ❌ Missing |
| `hspeed` | float | Horizontal speed | MotionComponent.velocity.x ✅ |
| `vspeed` | float | Vertical speed | MotionComponent.velocity.y ✅ |
| `speed` | float | Movement speed (magnitude) | ❌ Missing (polar) |
| `direction` | float | Movement direction (degrees) | ❌ Missing (polar) |
| `gravity` | float | Gravity force per step | ❌ Missing |
| `gravity_direction` | float | Gravity direction (degrees) | ❌ Missing |
| `friction` | float | Speed reduction per step | MotionComponent.friction ✅ |

### Appearance
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `sprite_index` | resource | Current sprite | ❌ Missing (SpriteComponent planned) |
| `image_index` | float | Current animation frame | ❌ Missing |
| `image_speed` | float | Animation speed | ❌ Missing |
| `image_xscale` | float | Horizontal scale | TransformComponent.scale.x ✅ |
| `image_yscale` | float | Vertical scale | TransformComponent.scale.y ✅ |
| `image_angle` | float | Rotation (degrees) | TransformComponent.rotation ✅ |
| `image_alpha` | float | Transparency (0–1) | ShapeComponent.alpha (partial) |
| `image_blend` | color | Color tint | ❌ Missing |
| `sprite_width` | float | Width of current sprite (read-only) | ❌ Missing |
| `sprite_height` | float | Height of current sprite (read-only) | ❌ Missing |
| `sprite_xoffset` | float | Sprite origin X offset | ❌ Missing |
| `sprite_yoffset` | float | Sprite origin Y offset | ❌ Missing |
| `visible` | bool | Whether instance is drawn | ❌ Missing |
| `depth` | float | Drawing order | ❌ Missing |

### Identity
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `id` | int | Unique instance identifier | Entity.id ✅ |
| `object_index` | resource | The object type | ❌ (no template system) |
| `solid` | bool | Whether solid for collisions | ColliderComponent.isStatic (partial) |
| `persistent` | bool | Survives room transitions | ❌ Missing |
| `mask_index` | resource | Override collision mask sprite | ColliderComponent (separate) ✅ |

### Alarms
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `alarm[0..11]` | int | Countdown timers (12 slots) | ❌ Missing |

### Path
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `path_index` | resource | Current path | ❌ Missing |
| `path_position` | float | Position along path (0–1) | ❌ Missing |
| `path_speed` | float | Path movement speed | ❌ Missing |
| `path_orientation` | float | Rotation from path direction | ❌ Missing |
| `path_scale` | float | Path size scale | ❌ Missing |

### Timeline
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `timeline_index` | resource | Current timeline | ❌ Missing |
| `timeline_position` | float | Current step in timeline | ❌ Missing |
| `timeline_speed` | float | Timeline playback speed | ❌ Missing |
| `timeline_running` | bool | Whether timeline is active | ❌ Missing |
| `timeline_loop` | bool | Whether timeline loops | ❌ Missing |

---

## Global Variables

### Game State
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `score` | float | Player score | ❌ Missing |
| `lives` | float | Player lives | ❌ Missing |
| `health` | float | Player health (0–100) | ❌ Missing |

### Room
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `room` | resource | Current room | SceneManager.activeScene (partial) ✅ |
| `room_width` | float | Current room width | ❌ Missing (hardcoded 800) |
| `room_height` | float | Current room height | ❌ Missing (hardcoded 600) |
| `room_speed` | float | Steps per second | Engine.config (partial) |
| `room_caption` | string | Window title | ❌ Missing |
| `room_persistent` | bool | Room persistence flag | ❌ Missing |
| `room_first` / `room_last` | resource | First/last room | ❌ Missing |
| `room_count` | int | Total rooms | ❌ Missing |

### Time & Performance
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `fps` | float | Current frames per second | Time.fps ✅ |
| `fps_real` | float | Real FPS (including draw) | Time (partial) |
| `current_time` | float | Milliseconds since game start | Time.elapsed (partial) |
| `delta_time` | float | Microseconds since last step | Time.deltaTime ✅ |

### View
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `view_enabled` | bool | Whether views are active | ❌ Missing |
| `view_current` | int | Currently rendering view index | ❌ Missing |
| `view_visible[0..7]` | bool | View visibility | ❌ Missing |
| `view_xview[0..7]` | float | View X in room | ❌ Missing |
| `view_yview[0..7]` | float | View Y in room | ❌ Missing |
| `view_wview[0..7]` | float | View width | ❌ Missing |
| `view_hview[0..7]` | float | View height | ❌ Missing |

### Mouse & Keyboard
| Variable | Type | Description | WHDK Equivalent |
|----------|------|-------------|-----------------|
| `mouse_x` | float | Mouse X in room | InputManager (partial) |
| `mouse_y` | float | Mouse Y in room | InputManager (partial) |
| `mouse_button` | int | Currently pressed button | InputManager (partial) |
| `keyboard_key` | int | Last key pressed | InputManager ✅ |
| `keyboard_lastkey` | int | Previous key pressed | InputManager (partial) |
| `keyboard_string` | string | Typed text buffer | ❌ Missing |

---

## Summary: Coverage Status

| Category | Total Variables | Implemented | Partial | Missing |
|----------|----------------|-------------|---------|---------|
| Position & Movement | 14 | 4 | 0 | 10 |
| Appearance | 14 | 3 | 1 | 10 |
| Identity | 5 | 2 | 1 | 2 |
| Alarms | 12 | 0 | 0 | 12 |
| Path | 5 | 0 | 0 | 5 |
| Timeline | 5 | 0 | 0 | 5 |
| Game State | 3 | 0 | 0 | 3 |
| Room | 7 | 1 | 1 | 5 |
| Time | 4 | 2 | 1 | 1 |
| View | 6+ | 0 | 0 | 6+ |
| Input | 5 | 1 | 3 | 1 |
| **Total** | **~80** | **~13** | **~7** | **~60** |
