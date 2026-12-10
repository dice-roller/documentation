[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / criticalSuccess

# Function: criticalSuccess()

> **criticalSuccess**(`comparePoint?`, `matchSize?`): [`CriticalSuccessNode`](../interfaces/CriticalSuccessNode.md)

Defined in: [src/ast/builders.ts:446](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L446)

Builds a critical success modifier with a compare point that defaults to the die's maximum.
An optional `matchSize` restricts the flag to complete sets of included dice with equal values.

## Parameters

### comparePoint?

[`ComparePoint`](../interfaces/ComparePoint.md)

### matchSize?

`number`

## Returns

[`CriticalSuccessNode`](../interfaces/CriticalSuccessNode.md)
