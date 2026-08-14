# PHASE 6: Event System

## Objective
Implement a complete per-entity event lifecycle system inspired by GM 8.1's event model. This is the backbone of all future game logic — without events, entities cannot react to anything.

## GM 8.1 Reference
- [06_EVENTS.md](../GM81_REF/06_EVENTS.md) — Complete event catalog

## Session Scope (Phase 6A — Core Events)
Implement the first tier of events: Create, Step, Destroy, Collision, and Keyboard.

## Files to Create/Modify

### [NEW] `src/components/EventSystemComponent.js` (< 150 lines)
Core event lifecycle component. Manages per-entity event subscriptions.
- Event hooks: `onCreate`, `onStep`, `onStepBegin`, `onStepEnd`, `onDestroy`
- Integration with Engine update cycle (Begin Step → Step → End Step order)
- `active` flag to enable/disable event processing
- Inspector properties: list of enabled events

### [MODIFY] `src/core/Engine.js`
Update the game loop to call entity events in correct order:
1. Begin Step events
2. Keyboard events (already partially handled by InputManager)
3. Step events
4. Physics / Collision (already handled by PhysicsWorld)
5. End Step events
6. Render

### [MODIFY] `src/ecs/Scene.js`
- Add `onSceneStart()` method — triggers Create events on all entities
- Add `destroyEntity(id)` — triggers Destroy event before removal
- Deferred destruction queue (`_pendingDestructions`)

### [MODIFY] `src/ui/InspectorPanel.js`
- Add EventSystemComponent to COMPONENT_FACTORIES
- Display event list in Inspector when component is attached

### [MODIFY] `src/storage/SceneSerializer.js`
- Serialize/deserialize EventSystemComponent

## Acceptance Criteria
- [ ] Entity with EventSystemComponent receives Create event when scene starts playing
- [ ] Step events fire every frame during simulation
- [ ] Destroy event fires when entity is removed
- [ ] Events stop firing when engine is paused/reset
- [ ] Event order matches GM 8.1 step cycle
- [ ] EventSystemComponent appears in Inspector and is serializable

## Verification
```bash
wc -l src/components/EventSystemComponent.js  # Must be < 150
```
Manual: Create entity → add EventSystemComponent → Play → verify events fire via console or telemetry.

---

## Session Scope (Phase 6B — Keyboard Events)
Add per-entity keyboard event handling (Held, Press, Release) through the event system.

### [NEW] `src/components/KeyboardEventComponent.js` (< 150 lines)
- `keyBindings` — Array of { key, eventType: "held"|"press"|"release", action }
- Reads from InputManager state each frame
- Configurable from Inspector: key dropdown + event type + action

### [MODIFY] `src/input/InputManager.js`
- Ensure `wasPressed(key)` and `wasReleased(key)` methods exist (press = just this frame, release = just this frame)

---

## Session Scope (Phase 6C — Collision Events)
Per-entity collision event responses configurable from Inspector.

### [NEW] `src/components/CollisionEventComponent.js` (< 150 lines)
- `responses` — Array of { targetEntity, action }
- Listens to `collision:detected` events from PhysicsWorld
- Filters by entity name/tag match
- Actions: "bounce", "destroy_self", "destroy_other", "emit_event", "set_variable"

### [MODIFY] `src/physics/PhysicsWorld.js`
- Ensure collision events include both entity references (already does)
