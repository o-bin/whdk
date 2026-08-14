# PHASE 14: Timelines

## Objective
Implement timed action sequences — entities can have a list of moments (step numbers) with associated actions, enabling cutscenes, boss patterns, and scripted level events without code.

## GM 8.1 Reference
- [15_TIMELINES.md](../GM81_REF/15_TIMELINES.md) — Timelines

## Files to Create/Modify

### [NEW] `src/components/TimelineComponent.js` (< 150 lines)
Scheduled action sequence component:
- `moments` — Array of { step: Number, actions: Array }
  - Each action: { type: String, params: Object }
  - Types: "emit_event", "set_variable", "create_entity", "destroy_self", "goto_scene", "set_alarm", "set_property"
- `position` — Current step counter (increments each frame when running)
- `speed` — Playback multiplier (default: 1)
- `running` — Boolean
- `loop` — Boolean, restart at end
- `update(dt)` — Advance position, check and execute matching moments

### [MODIFY] `src/ui/InspectorPanel.js`
- Add TimelineComponent to COMPONENT_FACTORIES
- Moment editor: list of step numbers with action type dropdowns and parameter fields
- Add/remove moments
- Play/pause/reset preview

### [MODIFY] `src/storage/SceneSerializer.js`
- Serialize/deserialize moments array

## Acceptance Criteria
- [ ] Moments execute at correct step numbers during simulation
- [ ] Action types (emit_event, set_variable, destroy_self, etc.) work
- [ ] Loop and speed settings work
- [ ] Timeline pauses with engine pause
- [ ] Timeline resets with engine reset
- [ ] Configurable from Inspector
- [ ] Save/load preserves timeline data
- [ ] All files < 150 lines

## Verification
Manual: Add TimelineComponent → set moment at step 60 to emit event → play → verify event fires after 1 second.
