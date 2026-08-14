# Movement Actions — GM 8.1 Reference for WHDK

## Description in GM 8.1

Movement actions control how instances move through the game world. GM 8.1 uses a polar coordinate system (speed + direction) alongside Cartesian velocity (hspeed, vspeed). Movement is automatically applied each step — the engine moves the instance by its speed in its direction.

## Detailed Features

### Core Movement Variables
- `x`, `y` — Current position
- `hspeed` — Horizontal speed (pixels per step, positive = right)
- `vspeed` — Vertical speed (pixels per step, positive = down)
- `speed` — Magnitude of movement vector (always >= 0)
- `direction` — Angle of movement in degrees (0 = right, 90 = up, 180 = left, 270 = down)
- `gravity` — Gravity force applied each step (pixels/step²)
- `gravity_direction` — Direction gravity pulls (270 = down, 90 = up)
- `friction` — Speed reduction per step (always positive, decelerates towards 0)

### Relationship: speed/direction ↔ hspeed/vspeed
These are linked — changing one updates the other:
- `hspeed = speed * cos(direction)`
- `vspeed = -speed * sin(direction)` (negative because Y is inverted in screen coords)
- Changing `hspeed` or `vspeed` recalculates `speed` and `direction`
- Changing `speed` or `direction` recalculates `hspeed` and `vspeed`

### Movement DnD Actions
- **Move Fixed**: Set speed in one of 8 directions (or stop). Grid of 9 directional buttons.
- **Move Free**: Set speed and direction (arbitrary angle)
- **Move Towards**: Move towards a point (x, y) at a given speed
- **Set Horizontal Speed**: Set hspeed directly
- **Set Vertical Speed**: Set vspeed directly
- **Set Gravity**: Set gravity and gravity_direction
- **Set Friction**: Set friction amount
- **Jump to Position**: Instantly teleport to (x, y) — absolute or relative
- **Jump to Start**: Return to the instance's starting position (xstart, ystart)
- **Jump to Random**: Teleport to a random position, optionally aligned to a grid
- **Snap to Grid**: Align position to nearest grid point
- **Reverse Horizontal**: Flip hspeed (hspeed = -hspeed)
- **Reverse Vertical**: Flip vspeed (vspeed = -vspeed)
- **Bounce**: Reverse direction based on collision normal. Options: against solid objects or all objects.
- **Wrap Screen**: When leaving one side of the room, appear on the opposite side. Options: horizontal, vertical, or both.
- **Set Path**: Assign a path resource for the instance to follow
- **End Path**: Stop following a path

### Automatic Movement
Every step, GM automatically does:
1. Apply gravity: `hspeed += gravity * cos(gravity_direction)`, `vspeed += gravity * -sin(gravity_direction)`
2. Apply friction: reduce speed towards 0 by friction amount
3. Move: `x += hspeed`, `y += vspeed`

---

## WHDK Current Status

⚠️ **Partial**:
- `MotionComponent` has velocity (vx, vy), acceleration (ax, ay), and friction
- `TransformComponent` has position (x, y), rotation, scale
- Physics system handles collision-based movement
- Missing: speed/direction polar system, gravity, bounce, wrap, jump actions

---

## What WHDK Needs to Implement

### MotionComponent Enhancements
Add to existing MotionComponent or create MovementSystem:
- `speed` / `direction` — Polar velocity (synced with velocity.x/y)
- `gravity` / `gravityDirection` — Per-entity gravity force and angle
- `friction` — Already exists, verify it works like GM (decelerate towards 0)
- Auto-sync between polar (speed/direction) and Cartesian (vx/vy) when either changes

### Movement Utility Functions
Scene or entity-level methods:
- `moveTowards(targetX, targetY, speed)` — Set direction towards target
- `jumpTo(x, y)` — Instant teleport
- `jumpToStart()` — Return to creation position
- `reverseHorizontal()` / `reverseVertical()` — Flip velocity components
- `bounce(normal)` — Reflect velocity based on collision normal
- `wrapScreen(horizontal, vertical)` — Wrap at room boundaries

### Inspector Integration
- MotionComponent properties already shown in Inspector
- Add: gravity, gravityDirection, speed/direction display
- Add: preset buttons or select for common movement patterns

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| `speed` / `direction` (polar) | MotionComponent.speed / .direction (new) |
| `hspeed` / `vspeed` | MotionComponent.velocity.x / .y (exists) |
| `gravity` / `gravity_direction` | MotionComponent.gravity / .gravityDirection (new) |
| `friction` | MotionComponent.friction (exists) |
| Automatic `x += hspeed` each step | SceneManager.update() applies velocity (exists) |
| Bounce action | CollisionSolver handles restitution (exists partially) |
| Wrap Screen action | New utility: entity.wrapScreen(roomW, roomH) |
| Move Fixed (8-direction grid) | KeyboardControllerComponent (exists) |
