# Score, Lives & Health — GM 8.1 Reference for WHDK

## Description in GM 8.1

GM 8.1 has three built-in global variables for common game state: `score`, `lives`, and `health`. These are available everywhere without needing to declare them. Special actions and functions exist to manipulate, test, and display them.

## Detailed Features

### Built-in Global Variables
- `score` — Integer, starts at 0. General purpose points counter.
- `lives` — Integer, starts at -1 (disabled). When enabled and reaches 0, fires "No More Lives" event.
- `health` — Float, starts at 100. Represents percentage (0–100). When reaches 0, fires "No More Health" event (via Other events).

### Score Actions
- **Set Score**: Assign or modify the score value. Parameters: value, relative flag.
- **If Score**: Test score against a value (equal, less, greater).
- **Draw Score**: Display score at (x, y) with a caption string (e.g., "Score: ").
- **Show Highscore Table**: Display a built-in highscore dialog with up to 10 entries.
- **Clear Highscore Table**: Reset the stored highscores.

### Lives Actions
- **Set Lives**: Assign or modify lives count.
- **If Lives**: Test lives against a value.
- **Draw Lives**: Display lives at (x, y). Can draw with a sprite icon (e.g., show 3 heart sprites for 3 lives).
- **Draw Lives Image**: Draw the lives count using a sprite repeated N times.

### Health Actions
- **Set Health**: Assign or modify health percentage.
- **If Health**: Test health against a value.
- **Draw Health**: Draw a health bar. Parameters: x1, y1, x2, y2, back_color, bar_color.
- **Score Caption**: Set the window title to show score/lives/health values.

### Related Events
- **No More Lives** (Other events): Fires when `lives` reaches 0.
- **No More Health** is not a built-in event in GM 8.1 — typically checked in Step event.

---

## WHDK Current Status

❌ **Not implemented**. No global game state variables exist.

---

## What WHDK Needs to Implement

### GameStateComponent (Scene-level or Engine-level)
A singleton component or module holding global game state:

```
GameState {
  score: 0,          // Integer
  lives: -1,         // Integer (-1 = disabled)
  health: 100,       // Float (0–100)
  customVars: {}     // Map for user-defined global variables
}
```

### GameStateManager (`src/core/GameStateManager.js`)
- `getScore()` / `setScore(value)` / `addScore(delta)`
- `getLives()` / `setLives(value)` / `addLives(delta)`
- `getHealth()` / `setHealth(value)` / `addHealth(delta)`
- `getVar(name)` / `setVar(name, value)`
- Emit events when critical thresholds are reached:
  - `"gamestate:no_more_lives"` when lives reaches 0
  - `"gamestate:no_more_health"` when health reaches 0
  - `"gamestate:score_changed"` on score updates
- Integration with serialization (save/load game state with scene)

### HUD / Display Components
- **ScoreDisplayComponent**: Draws score text on screen
  - `caption` — Label prefix (e.g., "Score: ")
  - `position` — Screen coordinates
  - `fontFamily`, `fontSize`, `color`
- **LivesDisplayComponent**: Draws lives count or sprite icons
  - `displayMode` — "text" or "sprite"
  - `spriteDT1` — DT1 string for the life icon
- **HealthBarComponent**: Draws a health bar
  - `x`, `y`, `width`, `height`
  - `backgroundColor`, `barColor`
  - Shows percentage based on `health` value

### Inspector Integration
- GameState values editable from a scene-level panel or a dedicated "Game State" section
- Toolbar or telemetry panel shows current score/lives/health during simulation

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| `score` global variable | GameStateManager.score |
| `lives` global variable | GameStateManager.lives |
| `health` global variable | GameStateManager.health |
| Score DnD actions | GameStateManager methods |
| Draw Score/Lives/Health | HUD display components |
| Highscore table | Future: localStorage-based leaderboard |
| No More Lives event | EventBus: "gamestate:no_more_lives" |
| Window caption with score | TelemetryPanel or Toolbar display |
