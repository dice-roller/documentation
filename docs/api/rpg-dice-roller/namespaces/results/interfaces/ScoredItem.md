[@dice-roller/rpg-dice-roller](../../../../index.md) / [results](../index.md) / ScoredItem

# Interface: ScoredItem

Defined in: [src/results/types.ts:39](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L39)

A die roll or group member that modifier handlers can transform using the result helpers.

## Extended by

- [`DieResult`](DieResult.md)
- [`GroupMemberResult`](GroupMemberResult.md)

## Properties

### calculationValue

> `readonly` **calculationValue**: `number`

Defined in: [src/results/types.ts:43](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L43)

The value used in totals (e.g. `1` / `-1` / `0` for target successes / failures).

***

### flags

> `readonly` **flags**: readonly (`"max"` \| `"min"` \| `"explode-matching-batch"` \| `"explode"` \| `"drop"` \| `"re-roll"` \| `"unique"` \| `"critical-success"` \| `"critical-failure"` \| `"compound"` \| `"penetrate"` \| `"explode-matching-batch-failure"` \| `"re-roll-once"` \| `"target-success"` \| `"target-failure"` \| `"unique-once"`)[]

Defined in: [src/results/types.ts:47](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L47)

Semantic markers for presenters; setting a flag alone does not change the total.

***

### mapResult?

> `readonly` `optional` **mapResult?**: [`ExpressionResult`](../../../../type-aliases/ExpressionResult.md)

Defined in: [src/results/types.ts:49](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L49)

The evaluated expression used to map this item, including any nested rolls.

***

### matchingSets?

> `readonly` `optional` **matchingSets?**: readonly [`MatchingSetMembership`](MatchingSetMembership.md)[]

Defined in: [src/results/types.ts:51](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L51)

Recorded set memberships in evaluation order. Omitted when the item has no memberships.

***

### useInTotal

> `readonly` **useInTotal**: `boolean`

Defined in: [src/results/types.ts:45](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L45)

`false` when dropped (or otherwise excluded from the total).

***

### value

> `readonly` **value**: `number`

Defined in: [src/results/types.ts:41](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L41)

The value after modifiers (e.g. after re-rolls, or `max` / `min`).
