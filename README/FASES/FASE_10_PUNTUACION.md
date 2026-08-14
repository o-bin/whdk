# PHASE 10: Score, Lives & Health (Game State)

## Objective
Implement GM 8.1's global game state variables (score, lives, health) with display components and event triggers.

## GM 8.1 Reference
- [10_ACTIONS_SCORE.md](../GM81_REF/10_ACTIONS_SCORE.md) — Score, Lives & Health

## Files to Create/Modify

### [NEW] `src/core/GameStateManager.js` (< 150 lines)
Global game state singleton:
- `score`, `lives`, `health` — Core state variables
- `customVars` — Map for user-defined global variables
- get/set/add methods for each
- Emit events on critical thresholds (no more lives, no more health)
- Integration with Engine (reset on engine:reset)
- Serialization support

### [NEW] `src/components/ScoreDisplayComponent.js` (< 150 lines)
HUD component that draws score/lives/health on screen:
- `displayType` — "score", "lives", "health_bar", "custom_var"
- `caption` — Label prefix
- `fontSize`, `fontFamily`, `color`
- `screenX`, `screenY` — Fixed screen position (not affected by camera)
- For health bar: `width`, `height`, `barColor`, `backgroundColor`

### [MODIFY] `src/ui/InspectorPanel.js`
- Add ScoreDisplayComponent to COMPONENT_FACTORIES

### [MODIFY] `src/rendering/Renderer2D.js`
- Draw ScoreDisplayComponent elements in screen space (after camera transform)

### [MODIFY] `src/storage/SceneSerializer.js`
- Serialize GameStateManager state with scene

## Acceptance Criteria
- [ ] Score, lives, health are accessible globally
- [ ] ScoreDisplayComponent draws values on screen
- [ ] Health bar renders correctly
- [ ] "No more lives" event fires when lives reaches 0
- [ ] Game state persists with save/load
- [ ] All files < 150 lines

## Verification
Manual: Add ScoreDisplayComponent to entity → set score/lives → play → verify display updates.
