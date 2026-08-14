# Objects — GM 8.1 Reference for WHDK

## Description in GM 8.1

Objects are the fundamental building blocks of a game. They define behavior through events and actions, have a sprite for visual appearance, and are placed into rooms as "instances". Objects themselves are templates; instances are the live copies in the game.

## Detailed Features

### Object Properties
- **Name**: Resource identifier (e.g., `obj_player`)
- **Sprite**: The sprite resource assigned for visual appearance
- **Visible**: Whether instances of this object are drawn (default: true)
- **Solid**: Whether instances are treated as solid for collision resolution (default: false)
- **Depth**: Drawing order — lower depth = drawn in front, higher = drawn behind. Default = 0.
- **Persistent**: If true, the instance survives room transitions and carries over to the next room
- **Parent**: Inheritance — a child object inherits all events from its parent. If a child doesn't define an event, the parent's version runs.
- **Mask**: Override collision mask sprite (use a different sprite for collisions than for display)

### Instance Properties (per live copy in the room)
- `x`, `y` — Position
- `xprevious`, `yprevious` — Previous frame's position
- `xstart`, `ystart` — Initial position when created
- `hspeed`, `vspeed` — Horizontal/vertical speed
- `speed`, `direction` — Polar speed and direction (degrees, 0 = right, 90 = up)
- `gravity`, `gravity_direction` — Gravity force and direction
- `friction` — Deceleration per step
- `image_index`, `image_speed` — Animation frame and speed
- `image_xscale`, `image_yscale` — Scale
- `image_angle` — Rotation
- `image_alpha` — Transparency
- `image_blend` — Color tint
- `depth` — Drawing depth
- `visible` — Whether to draw
- `solid` — Whether solid
- `persistent` — Whether persists across rooms
- `id` — Unique instance identifier
- `object_index` — The object type this instance belongs to

### Object Functions
- `instance_create(x, y, obj)` — Create a new instance at position
- `instance_destroy()` — Destroy the current instance
- `instance_exists(obj)` — Check if any instance of an object exists
- `instance_number(obj)` — Count instances of an object type
- `instance_find(obj, n)` — Get the nth instance of an object
- `instance_nearest(x, y, obj)` — Find closest instance
- `instance_furthest(x, y, obj)` — Find farthest instance

### Parent-Child Inheritance
- A child object inherits all events from its parent
- The child can override specific events
- Collision checks against a parent also trigger for all children
- `object_is_ancestor(child, parent)` — Check inheritance relationship

---

## WHDK Current Status

⚠️ **Partial implementation**:
- `Entity` exists with name, id, active flag, and component list
- No concept of depth, visibility, solid, persistence, or parent hierarchy
- No object templates — entities are created individually (not instanced from templates)
- Component-based (ECS) rather than inheritance-based

---

## What WHDK Needs to Implement

### Entity Extensions
Add these properties to existing Entity or via new components:
- `depth` — Drawing order (number, default: 0). Renderer sorts by depth.
- `visible` — Whether the entity is drawn (default: true). Renderer skips invisible entities.
- `solid` — Collision resolution hint (default: false)
- `persistent` — Survives room/scene transitions (default: false)

### Prefab / Template System (future)
- GM's "Object" = a template, "Instance" = a live copy
- WHDK equivalent: "Prefab" = a saved entity configuration that can be instantiated
- Store prefabs as serialized entity snapshots in the scene file
- Inspector button: "Save as Prefab" / "Instantiate Prefab"

### Parent-Child / Entity Hierarchy (future)
- Optional parent reference on Entity
- Child inherits components from parent unless overridden
- Useful for object type grouping (e.g., all "enemies" share collision behavior)

### Instance Management Functions
These map to scene-level utility methods:
- `scene.createEntity(name, x, y)` — Already exists
- `scene.destroyEntity(id)` — Already exists
- `scene.findEntitiesByComponent(componentName)` — Query by component
- `scene.findNearestEntity(x, y, filter)` — Spatial query

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| Object = template, Instance = live copy | Entity = live object (no template distinction yet) |
| Inheritance via Parent property | Component composition (ECS) — parent concept optional |
| `depth` property | Entity.depth or DepthComponent |
| `visible` flag | Entity.visible flag |
| `solid` flag | ColliderComponent.isStatic (partial overlap) |
| `persistent` flag | Entity.persistent (checked during scene transitions) |
| `object_index` (type reference) | Entity.tags or Entity.prefabType (future) |
| `instance_create(x, y, obj)` | scene.createEntityFromPrefab(name, x, y) (future) |
