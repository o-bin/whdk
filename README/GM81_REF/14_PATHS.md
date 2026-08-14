# Paths — GM 8.1 Reference for WHDK

## Description in GM 8.1

Paths are predefined routes that instances can follow. A path is a sequence of points connected by straight lines or smooth curves. Paths are created in the Path Editor and assigned to instances at runtime.

## Detailed Features

### Path Properties
- **Name**: Resource identifier (e.g., `pth_patrol`)
- **Points**: Ordered list of (x, y, speed) control points
- **Smooth**: If true, points are connected with smooth curves (spline interpolation). If false, straight line segments.
- **Closed**: If true, the path forms a loop (last point connects back to first)
- **Precision**: Smoothing precision for curved paths (1–8)

### Path Editor
- Visual editor: click to add points, drag to reposition
- Each point has x, y coordinates and a speed percentage (0–100)
- Speed percentage controls movement speed at that point along the path
- Preview shows the path shape (straight or curved)

### Path Assignment and Control
- `path_start(path, speed, endaction, absolute)` — Start following a path
  - `path` — Which path resource
  - `speed` — Movement speed (pixels per step)
  - `endaction` — What to do when reaching the end:
    - 0 = stop
    - 1 = restart from beginning
    - 2 = reverse direction
    - 3 = destroy the instance
  - `absolute` — If true, path coordinates are absolute. If false, relative to instance position.
- `path_end()` — Stop following the path
- `path_position` — Current position along path (0 = start, 1 = end)
- `path_speed` — Current path movement speed
- `path_orientation` — Rotation applied based on path direction
- `path_scale` — Scale factor applied to path shape
- `path_index` — Currently assigned path resource

### Path Functions
- `path_set_kind(path, kind)` — Set straight (0) or smooth (1)
- `path_set_closed(path, closed)` — Set loop flag
- `path_add_point(path, x, y, speed)` — Add point dynamically
- `path_change_point(path, n, x, y, speed)` — Modify existing point
- `path_delete_point(path, n)` — Remove a point
- `path_clear_points(path)` — Remove all points
- `path_get_number(path)` — Get point count
- `path_get_x(path, pos)` / `path_get_y(path, pos)` — Get position at normalized path position

### Related Events
- **End of Path** (Other events): Fires when the instance reaches the end of its path (if endaction allows)

---

## WHDK Current Status

❌ **Not implemented**. No path system exists.

---

## What WHDK Needs to Implement

### PathComponent (`src/components/PathComponent.js`)
Per-entity component for path following:
- `points` — Array of {x, y, speed} control points
- `smooth` — Boolean for curve interpolation
- `closed` — Boolean for loop
- `pathSpeed` — Overall movement speed
- `endAction` — "stop", "restart", "reverse", "destroy"
- `absolute` — Boolean (absolute vs relative coordinates)
- `position` — Current normalized position (0–1)
- `active` — Whether currently following the path
- `orientToPath` — Rotate entity to face movement direction

### Path Following Logic
In the update loop:
1. If path is active, advance `position` by `speed * dt / totalPathLength`
2. Interpolate between points to get current (x, y)
3. Set entity TransformComponent position
4. If smooth, use catmull-rom or bezier spline interpolation
5. At end of path, execute endAction

### Inspector Integration
- Point list editor: add/remove/edit (x, y, speed) entries
- Path visualization: draw the path in the viewport as a dashed line
- Endpoint indicators (circles at each control point)
- Preview button to animate entity along the path

### Serialization
- Points array and path properties serialize naturally to JSON
- No external path resources needed (inline on entity, like DT1 for sprites)

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| Path resources in IDE | PathComponent inline on entity |
| Path Editor (visual) | Inspector point list + viewport preview |
| `path_start(path, speed, endaction, absolute)` | PathComponent properties |
| Smooth curves (spline) | Catmull-rom interpolation |
| `path_position` (0–1) | PathComponent.position |
| End of Path event | EventBus: "path:ended" per entity |
| `path_orientation` | PathComponent.orientToPath → TransformComponent.rotation |
| Path speed percentage per point | points[n].speed multiplier |
