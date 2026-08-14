# PHASE 12: Alarms & Timers

## Objective
Implement GM 8.1's alarm system — 12 countdown timers per entity that fire events when reaching zero.

## GM 8.1 Reference
- [06_EVENTS.md](../GM81_REF/06_EVENTS.md) — Events (Alarm section)
- [08_ACTIONS_MAIN.md](../GM81_REF/08_ACTIONS_MAIN.md) — Main Actions (Set Alarm)

## Files to Create/Modify

### [NEW] `src/components/AlarmComponent.js` (< 150 lines)
12-slot alarm system per entity:
- `alarms[0..11]` — Array of 12 integers (-1 = disabled, >0 = counting down)
- `setAlarm(index, steps)` — Set alarm to fire after N steps
- `update(dt)` — Decrement active alarms by 1 each frame. When reaching 0, emit alarm event.
- Events emitted: `"alarm:fired"` with { entityId, alarmIndex }
- Inspector: 12 numeric fields showing alarm values, editable

### [MODIFY] `src/core/Engine.js` or Scene update
- Call AlarmComponent.update() for all entities with alarms, AFTER Begin Step and BEFORE Step (matching GM order)

### [MODIFY] `src/ui/InspectorPanel.js`
- Add AlarmComponent to COMPONENT_FACTORIES
- Display alarm slots as a compact grid of 12 inputs

### [MODIFY] `src/storage/SceneSerializer.js`
- Serialize/deserialize alarm values

## Acceptance Criteria
- [ ] 12 alarm slots per entity, each counting down independently
- [ ] Alarm fires event when reaching 0
- [ ] Setting alarm to -1 disables it
- [ ] Alarms pause when engine pauses
- [ ] Alarms reset when engine resets
- [ ] Configurable from Inspector
- [ ] Save/load preserves alarm state
- [ ] All files < 150 lines

## Verification
Manual: Add AlarmComponent → set alarm[0] = 180 → play → verify event fires after 3 seconds (at 60fps).
