# GM 8.1 Feature Reference — Master Index for WHDK

This directory contains a complete catalog of GameMaker 8.1 features, documented as a reference for implementing equivalent functionality in WHDK.

**Exclusions**: GML scripting language, 3D subsystem, Drag & Drop action blocks (visual programming), Extension Packages.

**Language**: All documentation in US English to minimize token usage.

**Sprite Technology**: WHDK uses the proprietary **DT1 (draw_tex)** format for inline pixel art sprites instead of external image files.

---

## Reference Files

| # | File | GM 8.1 Feature | WHDK Status |
|---|------|----------------|-------------|
| 01 | [SPRITES.md](./01_SPRITES.md) | Sprites: images, animation, origin, collision mask | ❌ Missing (DT1 technology ready) |
| 02 | ~~SOUNDS.md~~ | Sound effects and music playback | ⏸ Deferred |
| 03 | [BACKGROUNDS.md](./03_BACKGROUNDS.md) | Room backgrounds, tiling, parallax scrolling | ❌ Missing |
| 04 | [FONTS.md](./04_FONTS.md) | Text rendering with custom fonts | ❌ Missing |
| 05 | [OBJECTS.md](./05_OBJECTS.md) | Object properties: depth, visibility, persistence, parent | ⚠️ Partial (Entity exists, lacks depth/visibility/parent) |
| 06 | [EVENTS.md](./06_EVENTS.md) | Complete event system (Create, Step, Destroy, Collision, Keyboard, Mouse, Alarm, Draw, Other) | ⚠️ Partial (EventBus exists, no per-entity event model) |
| 07 | [ACTIONS_MOVE.md](./07_ACTIONS_MOVE.md) | Movement: speed, direction, gravity, friction, bounce, wrap | ⚠️ Partial (MotionComponent covers some) |
| 08 | [ACTIONS_MAIN.md](./08_ACTIONS_MAIN.md) | Create/destroy instances, change sprite, set alarm, room transitions | ⚠️ Partial (entity creation exists) |
| 09 | [ACTIONS_CONTROL.md](./09_ACTIONS_CONTROL.md) | Conditionals, blocks, repeat, variable testing | ❌ Missing |
| 10 | [ACTIONS_SCORE.md](./10_ACTIONS_SCORE.md) | Score, lives, health — global game state | ❌ Missing |
| 11 | [ACTIONS_DRAW.md](./11_ACTIONS_DRAW.md) | Drawing sprites, text, shapes, colors, alpha | ⚠️ Partial (Renderer2D draws shapes) |
| 12 | [ROOMS.md](./12_ROOMS.md) | Room properties, dimensions, speed, creation code, instances | ⚠️ Partial (Scene exists, single room only) |
| 13 | [VIEWS.md](./13_VIEWS.md) | Viewport, camera following, multiple views | ❌ Missing |
| 14 | [PATHS.md](./14_PATHS.md) | Path definition and object following | ❌ Missing |
| 15 | [TIMELINES.md](./15_TIMELINES.md) | Timed action sequences | ❌ Missing |
| 16 | [BUILTIN_VARS.md](./16_BUILTIN_VARS.md) | Built-in variables (position, speed, direction, sprite, room, etc.) | ⚠️ Partial |

---

## Legend

- ✅ **Implemented** — Feature exists in WHDK with full parity
- ⚠️ **Partial** — Some aspects exist but gaps remain
- ❌ **Missing** — Not yet implemented in WHDK
