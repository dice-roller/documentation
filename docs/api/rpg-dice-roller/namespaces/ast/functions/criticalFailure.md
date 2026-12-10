[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / criticalFailure

# Function: criticalFailure()

> **criticalFailure**(`comparePoint?`, `matchSize?`): [`CriticalFailureNode`](../interfaces/CriticalFailureNode.md)

Defined in: [src/ast/builders.ts:457](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L457)

Builds a critical failure modifier with a compare point that defaults to the die's minimum.
An optional `matchSize` restricts the flag to complete sets of included dice with equal values.

## Parameters

### comparePoint?

[`ComparePoint`](../interfaces/ComparePoint.md)

### matchSize?

`number`

## Returns

[`CriticalFailureNode`](../interfaces/CriticalFailureNode.md)
