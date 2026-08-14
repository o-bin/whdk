# Events — GM 8.1 Complete Event Reference for WHDK

## Description in GM 8.1

Events are the core mechanism that drives all game logic. Every object has a list of events, and each event contains actions that execute when the event is triggered. Without events, objects do nothing.

Events are NOT the same as actions — events define WHEN something happens, actions define WHAT happens.

---

## Complete Event Catalog

### 1. Create Event
- **Trigger**: Once, when the instance first appears in the room (placed in room editor or created via `instance_create`)
- **Use**: Initialize variables, set starting speed, assign sprites, configure initial state
- **GM behavior**: Runs before the first Step event. Only fires once per instance lifetime.

### 2. Destroy Event
- **Trigger**: When the instance is destroyed (via `instance_destroy()` action or function)
- **Use**: Cleanup tasks — spawn particles, play death sound, add score, create explosion effect
- **GM behavior**: Runs just before the instance is removed from memory. Does NOT fire when leaving a non-persistent room.

### 3. Alarm Events (Alarm 0 through Alarm 11)
- **Trigger**: When the alarm counter reaches 0
- **Count**: 12 independent alarms per object (Alarm 0 to Alarm 11)
- **Use**: Timed events — spawn enemies every N steps, flash damage, delayed actions, cooldown timers
- **GM behavior**: Set an alarm with `alarm[n] = steps`. Each game step, the alarm decrements by 1. When it hits 0, the Alarm event fires. Setting alarm to -1 disables it.
- **Example**: `alarm[0] = 60` → Alarm 0 fires after 60 steps (1 second at 60fps)

### 4. Step Events
- **Step (Normal)**: Runs every frame, in the middle of the step cycle
- **Begin Step**: Runs at the very beginning of each step, before collision checks and movement
- **End Step**: Runs at the very end of each step, after all movement and collisions are resolved
- **Use**: Continuous logic — check input, update position, AI behavior, custom physics
- **GM step order**: Begin Step → Alarm → Keyboard → Mouse → Step → Collision → End Step → Draw

### 5. Collision Events
- **Trigger**: When this instance's collision mask overlaps with an instance of the specified object
- **One per target object**: You add separate collision events for each object type you want to collide with
- **Use**: Damage on contact, bounce off walls, pick up items, trigger zones
- **GM behavior**: Checked every step after movement. Both instances involved can have collision events. The `other` keyword refers to the other instance in the collision.

### 6. Keyboard Events
Three sub-categories, each with entries for every key:

#### Keyboard (held)
- **Trigger**: Every step while the key is held down
- **Keys**: Letters (A–Z), Numbers (0–9), Arrow keys, Space, Enter, Shift, Control, Alt, Escape, Function keys (F1–F12), Numpad, Insert, Delete, Home, End, Page Up/Down, Tab, Backspace
- **Special entries**: `vk_anykey` (any key held), `vk_nokey` (no key held)

#### Key Press
- **Trigger**: Once, on the frame the key is first pressed down
- **Same key list as Keyboard**

#### Key Release
- **Trigger**: Once, on the frame the key is released
- **Same key list as Keyboard**

### 7. Mouse Events
- **Left Button / Right Button / Middle Button**: Click on the instance
- **Left Pressed / Right Pressed / Middle Pressed**: First frame of click on instance
- **Left Released / Right Released / Middle Released**: Release on instance
- **No Button**: No mouse button is pressed (runs every step)
- **Mouse Enter**: Mouse cursor enters the instance's bounding box
- **Mouse Leave**: Mouse cursor leaves the instance's bounding box
- **Global Mouse Events**: Same as above but trigger regardless of whether the cursor is over the instance
  - Global Left Button, Global Right Button, Global Middle Button
  - Global Left Pressed, Global Right Pressed, Global Middle Pressed
  - Global Left Released, Global Right Released, Global Middle Released
- **Mouse Wheel Up / Mouse Wheel Down**: Scroll events

### 8. Other Events
A miscellaneous category covering various game-state triggers:

- **Outside Room**: Instance has moved completely outside the room boundaries
- **Intersect Boundary**: Instance touches/crosses the room boundary edge
- **Game Start**: Fires once when the game begins (only in the first room's instances)
- **Game End**: Fires once when the game is about to close
- **Room Start**: Fires when entering a room (after creation events)
- **Room End**: Fires when leaving a room (before destroy events)
- **No More Lives**: When the built-in `lives` variable reaches 0
- **Animation End**: When the sprite's animation reaches the last sub-image and loops
- **End of Path**: When the instance finishes following its assigned path
- **Close Button**: When the user clicks the window close button
- **User Defined 0–15**: Custom events triggered manually via `event_perform(ev_other, ev_user0..15)` — 16 custom events for arbitrary logic

### 9. Draw Event
- **Trigger**: Every frame, during the rendering phase
- **Use**: Custom drawing — sprites, text, shapes, health bars, HUD, effects
- **GM behavior**: If no Draw event is defined, GM automatically draws the assigned sprite at the instance's position. Adding a Draw event overrides this default.
- **Important**: Only drawing functions/actions should go here. Game logic in Draw events can cause issues.

### 10. Trigger Events (advanced)
- Custom-named events that can be fired from code
- Rarely used in GM 8.1 (more common in later versions)
- Low priority for WHDK

---

## WHDK Current Status

⚠️ **Partial**:
- `EventBus` provides global pub/sub (`engine:play`, `engine:reset`, `collision:detected`, etc.)
- `KeyboardControllerComponent` handles keyboard input per entity
- No per-entity event model (Create, Step, Destroy, Alarm, Draw, etc.)
- No configurable event system from the Inspector

---

## What WHDK Needs to Implement

### EventSystemComponent (`src/components/EventSystemComponent.js`)
A component that gives an entity the full event lifecycle:

```
Events to support (in priority order):

Phase 1 (Core):
- Create — on entity creation / scene start
- Step (Begin, Normal, End) — per-frame update
- Destroy — on entity removal
- Collision — per collider pair (already partially exists)
- Keyboard (Held, Press, Release) — per key

Phase 2 (Timers & State):
- Alarm 0–11 — countdown timers
- Mouse (Click, Press, Release, Enter, Leave)

Phase 3 (Game Flow):
- Room Start / Room End
- Game Start / Game End
- Outside Room / Intersect Boundary
- Animation End
- No More Lives

Phase 4 (Custom):
- User Defined 0–15
- Draw (custom rendering override)
```

### Event Execution Order (per frame)
Following GM 8.1's step order:
1. Begin Step
2. Alarm events (decrement counters, fire at 0)
3. Keyboard events
4. Mouse events
5. Step (Normal)
6. Movement / Physics (already handled by PhysicsWorld)
7. Collision events
8. End Step
9. Draw events (during render phase)

### Integration with Inspector
- Event list visible in Inspector when entity is selected
- Add/remove events per entity
- Each event shows its associated "actions" (which in WHDK will be component behaviors or configurable responses)

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| Events defined per Object (template) | Events defined per Entity (instance) via EventSystemComponent |
| Actions dragged into events | Component behaviors triggered by events |
| `alarm[n] = steps` | AlarmComponent or EventSystemComponent.setAlarm(n, steps) |
| `other` keyword in collisions | Collision event data includes reference to other entity |
| Draw event overrides default sprite | Custom draw flag on SpriteComponent |
| `event_perform()` for user events | EventBus.emit("user:event_N", entity) |
| Step order is hardcoded by engine | Engine.loop() calls systems in defined order |
