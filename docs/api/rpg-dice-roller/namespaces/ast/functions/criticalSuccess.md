[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / criticalSuccess

# Function: criticalSuccess()

> **criticalSuccess**(`comparePoint?`, `matchSize?`): [`CriticalSuccessNode`](../interfaces/CriticalSuccessNode.md)

Defined in: [src/ast/builders.ts:454](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L454)

Builds a critical success modifier with a compare point that defaults to the die's maximum.
An optional `matchSize` restricts the flag to equal-valued included dice in
complete sets, with `"any"` (bare `#`) grouping all occurrences when at least two match.

## Parameters

### comparePoint?

[`ComparePoint`](../interfaces/ComparePoint.md)

### matchSize?

[`MatchSize`](../type-aliases/MatchSize.md)

## Returns

[`CriticalSuccessNode`](../interfaces/CriticalSuccessNode.md)
