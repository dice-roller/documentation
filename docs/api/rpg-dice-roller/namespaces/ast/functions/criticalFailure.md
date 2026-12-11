[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / criticalFailure

# Function: criticalFailure()

> **criticalFailure**(`comparePoint?`, `matchSize?`): [`CriticalFailureNode`](../interfaces/CriticalFailureNode.md)

Defined in: [src/ast/builders.ts:462](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L462)

Builds a critical failure modifier with a compare point that defaults to the die's minimum.
An optional `matchSize` restricts the flag to equal-valued included dice in
complete sets, with `"any"` (bare `#`) grouping all occurrences when at least two match.

## Parameters

### comparePoint?

[`ComparePoint`](../interfaces/ComparePoint.md)

### matchSize?

[`MatchSize`](../type-aliases/MatchSize.md)

## Returns

[`CriticalFailureNode`](../interfaces/CriticalFailureNode.md)
