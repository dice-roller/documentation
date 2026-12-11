[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / explode

# Function: explode()

> **explode**(`options?`): [`ExplodeNode`](../interfaces/ExplodeNode.md)

Defined in: [src/ast/builders.ts:281](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L281)

Explodes rolls meeting the compare point, which defaults to the die's maximum.
Use `matchSize` to require complete equal-valued sets within each generation.
A positive safe-integer `limit` bounds additional generations per initial die, or
across the pool with matching, and is capped by the context's `maxIterations`.
The positive safe-integer `amount` defaults to one child per triggering die.

## Parameters

### options?

#### amount?

`number`

#### comparePoint?

[`ComparePoint`](../interfaces/ComparePoint.md)

#### compound?

`boolean`

#### limit?

`number`

#### matchSize?

[`MatchSize`](../type-aliases/MatchSize.md)

#### penetrate?

`boolean`

## Returns

[`ExplodeNode`](../interfaces/ExplodeNode.md)
