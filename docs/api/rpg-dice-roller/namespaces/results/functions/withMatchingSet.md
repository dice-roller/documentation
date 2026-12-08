[@dice-roller/rpg-dice-roller](../../../../index.md) / [results](../index.md) / withMatchingSet

# Function: withMatchingSet()

> **withMatchingSet**\<`T`\>(`item`, `membership`): `T`

Defined in: [src/results/die-result.ts:38](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/die-result.ts#L38)

Returns an item of the same type with a membership appended immutably.
If the item already has the same modifier and set indexes, retains the existing membership.

## Type Parameters

### T

`T` *extends* [`ScoredItem`](../interfaces/ScoredItem.md)

## Parameters

### item

`T`

The die result or group member to record the membership on.

### membership

[`MatchingSetMembership`](../interfaces/MatchingSetMembership.md)

The set membership to append.

## Returns

`T`

The item with the new membership, or the original item if it already has that set.
