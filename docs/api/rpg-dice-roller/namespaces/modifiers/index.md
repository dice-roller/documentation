---
sidebarDepth: 0
---

[@dice-roller/rpg-dice-roller](../../../index.md) / modifiers

# modifiers

Modifier definitions, handlers, and registries for extending roll behavior.

## Classes

| Class | Description |
| ------ | ------ |
| [ModifierRegistry](classes/ModifierRegistry.md) | Modifier handlers by name. |

## Interfaces

| Interface | Description |
| ------ | ------ |
| [ModifierHandler](interfaces/ModifierHandler.md) | The behaviour of a modifier. |
| [ModifierInput](interfaces/ModifierInput.md) | Context and modifier node supplied to a handler alongside its items. |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [ModifierHandlerOf](type-aliases/ModifierHandlerOf.md) | The handler for the modifier with the given name. |
| [ModifierTarget](type-aliases/ModifierTarget.md) | What a modifier can be attached to. |

## Variables

| Variable | Description |
| ------ | ------ |
| [builtInModifierHandlers](variables/builtInModifierHandlers.md) | The built-in handlers, in execution order. The array, handlers, and their target arrays are frozen. |
| [criticalFailureHandler](variables/criticalFailureHandler.md) | Flags rolls that meet the compare point (the die's min by default) as `critical-failure`. `cf#2` matches complete pairs, while `cf#` matches all occurrences of a repeated value. Only included dice qualify for sets, based on their current values. Set memberships are recorded when the source modifier index is available. |
| [criticalSuccessHandler](variables/criticalSuccessHandler.md) | Flags rolls that meet the compare point (the die's max by default) as `critical-success`. `cs#2` matches complete pairs, while `cs#` matches all occurrences of a repeated value. Only included dice qualify for sets, based on their current values. Set memberships are recorded when the source modifier index is available. |
| [dropHandler](variables/dropHandler.md) | `d`, `dl`, `dh`: drops the lowest / highest `qty` items (flag `drop`). `d` defaults to lowest. |
| [explodeHandler](variables/explodeHandler.md) | `!`, `!!`, `!p`, `!!p`: rolls another die whenever a roll matches the compare point (the die's max by default), up to the modifier limit or `ctx.limits.maxIterations` times per initial die (default 1000 generations). `:amount` generates that many children per match, visited depth-first. At the per-die generation limit the last extra roll is retained even if it matches. If the per-pool generated-roll budget is spent, pending branches stop and only dice that actually generated children are flagged as triggers. |
| [explodeMatchingBatchHandler](variables/explodeMatchingBatchHandler.md) | `!m`: repeats a complete batch when every die in it has the same value and the optional compare point matches. An optional failure compare point is checked first and zeroes accumulated scoring. Limits count additional batches and are capped by `ctx.limits.maxIterations`. |
| [keepHandler](variables/keepHandler.md) | `k`, `kh`, `kl`: keeps the highest / lowest `qty` items, and drops the rest (flag `drop`). `k` defaults to highest. |
| [mapHandler](variables/mapHandler.md) | `map(expression)`: evaluates the expression once for each supplied item. |
| [maxHandler](variables/maxHandler.md) | `max5`: lowers rolls above the value to the value (flag `max`). |
| [minHandler](variables/minHandler.md) | `min2`: raises rolls below the value to the value (flag `min`). |
| [reRollHandler](variables/reRollHandler.md) | `r`, `ro` and numeric limits: re-roll rolls that match the compare point (the die's min by default). `:amount` replaces each match with that many children, visited depth-first. A single replacement retains the original initial value; branching children retain their own. |
| [sortHandler](variables/sortHandler.md) | `s`, `sa`, `sd`: sorts the items by value, ascending or descending. `s` defaults to ascending. |
| [targetHandler](variables/targetHandler.md) | Counts weighted successes and failures, e.g. `>=8:2f<=2` or `>=6=10:2#2`. |
| [uniqueHandler](variables/uniqueHandler.md) | `u`, `uo` and numeric limits: re-roll rolls whose value an earlier roll already has (optionally only those matching the compare point), replacing the value (the initial value is kept). The first roll is never re-rolled. |

## Functions

| Function | Description |
| ------ | ------ |
| [findMatchingSets](functions/findMatchingSets.md) | Finds complete, non-overlapping sets of scored items with the same current `value`. Only items with `useInTotal` set to `true` are eligible, regardless of their flags. Items must meet the compare point when supplied and have strictly equal numeric values within each set. Positive and negative zero are equivalent, and `NaN` cannot form a set. The input array and its items are left intact. |
| [matchesComparePoint](functions/matchesComparePoint.md) | Whether the value matches the compare point, e.g. `matchesComparePoint({ operator: ">=", value: 8 }, 9)`. |
