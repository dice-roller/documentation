[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / reRoll

# Function: reRoll()

> **reRoll**(`options?`): [`ReRollNode`](../interfaces/ReRollNode.md)

Defined in: [src/ast/builders.ts:416](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L416)

Re-roll matching dice. `once` is the `ro` alias; numeric `limit: 1` has the same budget but
retains `r1` notation. Limits count generations per die unless matching is enabled.
`amount` is the positive safe-integer number of replacement dice generated per match and defaults
to 1. Set `matchSize` to a number for complete sets or `"any"` for all repeats of
each eligible value. The compare point defaults to the die minimum. With matching,
limits count shared replacement generations up to the context cap. Only new dice
can match again, so duplicates can remain. Each child inherits its parent's matching memberships.

## Parameters

### options?

#### amount?

`number`

#### comparePoint?

[`ComparePoint`](../interfaces/ComparePoint.md)

#### limit?

`number`

#### matchSize?

[`MatchSize`](../type-aliases/MatchSize.md)

#### once?

`boolean`

## Returns

[`ReRollNode`](../interfaces/ReRollNode.md)
