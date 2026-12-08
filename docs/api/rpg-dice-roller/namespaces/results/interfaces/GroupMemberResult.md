[@dice-roller/rpg-dice-roller](../../../../index.md) / [results](../index.md) / GroupMemberResult

# Interface: GroupMemberResult

Defined in: [src/results/types.ts:108](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L108)

One expression of a roll group, with scoring separate from its nested expression result.

## Extends

- [`ScoredItem`](ScoredItem.md)

## Properties

### calculationValue

> `readonly` **calculationValue**: `number`

Defined in: [src/results/types.ts:43](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L43)

The value used in totals (e.g. `1` / `-1` / `0` for target successes / failures).

#### Inherited from

[`ScoredItem`](ScoredItem.md).[`calculationValue`](ScoredItem.md#calculationvalue)

***

### flags

> `readonly` **flags**: readonly (`"max"` \| `"min"` \| `"explode-matching-batch"` \| `"explode"` \| `"drop"` \| `"re-roll"` \| `"unique"` \| `"critical-success"` \| `"critical-failure"` \| `"compound"` \| `"penetrate"` \| `"explode-matching-batch-failure"` \| `"re-roll-once"` \| `"target-success"` \| `"target-failure"` \| `"unique-once"`)[]

Defined in: [src/results/types.ts:47](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L47)

Semantic markers for presenters; setting a flag alone does not change the total.

#### Inherited from

[`ScoredItem`](ScoredItem.md).[`flags`](ScoredItem.md#flags)

***

### mapResult?

> `readonly` `optional` **mapResult?**: [`ExpressionResult`](../../../../type-aliases/ExpressionResult.md)

Defined in: [src/results/types.ts:49](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L49)

The evaluated expression used to map this item, including any nested rolls.

#### Inherited from

[`ScoredItem`](ScoredItem.md).[`mapResult`](ScoredItem.md#mapresult)

***

### matchingSets?

> `readonly` `optional` **matchingSets?**: readonly [`MatchingSetMembership`](MatchingSetMembership.md)[]

Defined in: [src/results/types.ts:51](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L51)

Recorded set memberships in evaluation order. Omitted when the item has no memberships.

#### Inherited from

[`ScoredItem`](ScoredItem.md).[`matchingSets`](ScoredItem.md#matchingsets)

***

### result

> `readonly` **result**: [`ExpressionResult`](../../../../type-aliases/ExpressionResult.md)

Defined in: [src/results/types.ts:111](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L111)

The evaluated expression; scoring changes to the member need not change this result.

***

### type

> `readonly` **type**: `"group-member"`

Defined in: [src/results/types.ts:109](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L109)

***

### useInTotal

> `readonly` **useInTotal**: `boolean`

Defined in: [src/results/types.ts:45](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L45)

`false` when dropped (or otherwise excluded from the total).

#### Inherited from

[`ScoredItem`](ScoredItem.md).[`useInTotal`](ScoredItem.md#useintotal)

***

### value

> `readonly` **value**: `number`

Defined in: [src/results/types.ts:41](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L41)

The value after modifiers (e.g. after re-rolls, or `max` / `min`).

#### Inherited from

[`ScoredItem`](ScoredItem.md).[`value`](ScoredItem.md#value)
