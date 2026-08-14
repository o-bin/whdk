# Control Actions — GM 8.1 Reference for WHDK

## Description in GM 8.1

Control actions manage the flow of logic within events. They provide conditionals (if/else), loops (repeat), variable management, and code execution. These are the "programming" actions — the equivalent of control structures in a programming language but presented as drag-and-drop blocks.

## Detailed Features

### Conditional Tests
- **If an Expression**: Evaluate a GML expression and execute the next action/block if true
- **If a Collision at Position**: Check if moving to (x, y) would cause a collision with a specified object
- **If Object at Position**: Check if an instance of a specified object exists at (x, y)
- **If Instance Count**: Check if the number of instances of an object is equal to, less than, or greater than a value
- **If Dice Roll**: Random chance — succeeds 1 out of N times (e.g., 1 in 6)
- **If Question**: Show a yes/no dialog to the player and branch based on answer
- **If Mouse Button**: Check if a specific mouse button is currently pressed
- **If Instance Aligned**: Check if instance position is aligned to a grid

### Logic Flow
- **Start Block / End Block**: Group multiple actions into a single block (equivalent to `{ }` braces)
- **Else**: Execute the following action/block if the previous condition was false
- **Repeat**: Execute the following action/block N times
- **Exit Event**: Stop executing the current event (equivalent to `return`)

### Variable Operations
- **Set Variable**: Assign a value to a variable. Parameters: variable name, value, relative flag.
- **If Variable**: Test a variable against a value (equal, less, greater)
- **Draw Variable**: Display the value of a variable on screen at (x, y)

### Code Execution
- **Execute Code**: Open a GML code editor to write arbitrary code (EXCLUDED from WHDK scope)
- **Execute Script**: Run a script resource (EXCLUDED — no GML)
- **Comment**: Add a non-executing comment to the action list for documentation

---

## WHDK Current Status

❌ **Not implemented**. WHDK has no visual logic/control flow system. The EventBus provides event handling but no conditional or iterative logic configurable from the UI.

---

## What WHDK Needs to Implement

### Approach: Condition-Based Components

Since WHDK excludes GML scripting, control flow will be handled through configurable condition/action components rather than a block-based visual programming system.

### ConditionComponent (`src/components/ConditionComponent.js`)
Configurable from the Inspector, defines conditional behaviors:
- `conditionType` — "collision", "variable", "instanceCount", "random", "keyboard", "mouse"
- `target` — What to test (entity name, variable name, key, etc.)
- `operator` — "equal", "less", "greater", "notEqual"
- `value` — Test value
- `thenAction` — What to do if true (emit event, set variable, destroy, create, etc.)
- `elseAction` — What to do if false (optional)

### Variable System
- `VariableComponent` — Key-value store of custom variables per entity
  - `variables` — Map of name → value pairs
  - `setVariable(name, value)` — Set or create a variable
  - `getVariable(name)` — Read a variable
  - `modifyVariable(name, delta)` — Add/subtract from numeric variable
- Global variables stored on the Scene or Engine level
- Inspector: editable variable list per entity

### Instance Count Queries
- `scene.countEntitiesByTag(tag)` or `scene.countEntitiesWithComponent(componentName)`
- Useful for conditions like "if no enemies remain, go to next room"

### Random Chance
- Utility: `MathUtils.diceRoll(sides)` — returns true 1/N of the time
- Integrated into ConditionComponent as a condition type

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| DnD blocks with Start/End Block | Component-based conditions (no visual blocks) |
| `If Expression` (GML code) | ConditionComponent with predefined condition types |
| `Set Variable` / `If Variable` | VariableComponent key-value store |
| `Repeat N times` | Loop count on action configuration |
| `Execute Code` / `Execute Script` | EXCLUDED — no scripting |
| `Exit Event` | ConditionComponent.skipIfFalse behavior |
| `Comment` action | Not needed (Inspector labels serve this purpose) |

> **Note**: This is the most architecturally different area between GM 8.1 and WHDK. GM's control actions are essentially a visual programming language. WHDK replaces this with a declarative component model — configure conditions and responses through the Inspector rather than programming logic flow.
