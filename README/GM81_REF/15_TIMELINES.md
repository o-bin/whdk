# Timelines — GM 8.1 Reference for WHDK

## Description in GM 8.1

Timelines are sequences of actions scheduled to execute at specific moments (step numbers). Unlike alarms (which are per-instance countdown timers), timelines are reusable resources that define a scripted sequence of events over time — like a cutscene script or a choreographed enemy pattern.

## Detailed Features

### Timeline Properties
- **Name**: Resource identifier (e.g., `tl_intro_cutscene`)
- **Moments**: A list of (step_number, action_list) pairs
  - Step 0 → actions to execute at the start
  - Step 30 → actions to execute at step 30
  - Step 60 → actions to execute at step 60
  - etc.
- Each moment can contain multiple actions (same as event actions)

### Timeline Assignment
- `timeline_index` — Assign a timeline to an instance
- `timeline_position` — Current playback position (step number)
- `timeline_speed` — Playback speed multiplier (default: 1, 0 = paused, 2 = double speed)
- `timeline_running` — Whether the timeline is currently playing
- `timeline_loop` — Whether to loop when reaching the last moment

### Timeline Control Functions
- `timeline_position = 0` — Reset to beginning
- `timeline_running = true/false` — Start/stop playback
- `timeline_speed = N` — Change playback speed

### Timeline Editor
- Visual list of moments (step numbers)
- Click a moment to add/edit actions for that step
- Add/remove moments
- Preview shows timeline length and moment distribution

### Common Uses
- Cutscenes: move camera, show text, spawn entities at specific times
- Boss patterns: attack sequence with timed phases
- Level events: spawn waves of enemies at intervals
- Tutorials: show instructions at specific moments

---

## WHDK Current Status

❌ **Not implemented**. No timeline system exists.

---

## What WHDK Needs to Implement

### TimelineComponent (`src/components/TimelineComponent.js`)
Per-entity component for timed action sequences:
- `moments` — Array of { step: Number, actions: Array } entries
  - Each action: { type: String, params: Object }
  - Action types: "emit_event", "set_variable", "create_entity", "destroy_self", "goto_scene", etc.
- `position` — Current step counter (increments each frame)
- `speed` — Playback speed multiplier (default: 1)
- `running` — Boolean, whether playing
- `loop` — Boolean, restart from 0 at end
- `totalLength` — Max step number (auto-calculated from moments)

### Timeline Execution Logic
Each frame, if running:
1. Increment position by speed
2. Check if any moment matches the current position (floor)
3. Execute all actions for matching moments
4. If position > totalLength and loop, reset to 0
5. If position > totalLength and !loop, set running = false

### Action Types (configurable without scripting)
- `"emit_event"` — Fire a named event on the EventBus
- `"set_variable"` — Set a variable on this entity or global state
- `"create_entity"` — Spawn an entity at position
- `"destroy_self"` — Destroy this entity
- `"goto_scene"` — Transition to another scene
- `"set_alarm"` — Set an alarm on this entity
- `"play_tone"` — Play a synthesized tone (future)
- `"set_property"` — Change a component property on this or another entity

### Inspector Integration
- Timeline editor: list of moments with step number and action type
- Add/remove moments
- Each moment: step number input + action type dropdown + parameter fields
- Play/pause/reset buttons for preview
- Visual timeline bar showing moment distribution

### Serialization
- Moments array with step numbers and action definitions
- Serializes naturally to JSON

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| Timeline resources in IDE | TimelineComponent inline on entity |
| Timeline Editor (visual) | Inspector moment list editor |
| `timeline_index` | TimelineComponent on entity |
| `timeline_position` | TimelineComponent.position |
| `timeline_speed` | TimelineComponent.speed |
| `timeline_running` | TimelineComponent.running |
| `timeline_loop` | TimelineComponent.loop |
| Moments with DnD actions | Moments with typed action objects |
| GML code in moments | EXCLUDED — predefined action types only |
