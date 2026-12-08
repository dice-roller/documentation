[@dice-roller/rpg-dice-roller](../../../../index.md) / [results](../index.md) / MatchingSetMembership

# Interface: MatchingSetMembership

Defined in: [src/results/types.ts:27](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L27)

A scored item's membership in a set formed by a modifier.
The owning pool or group together with the modifier and set indexes identifies the set.

## Properties

### modifierIndex

> `readonly` **modifierIndex**: `number`

Defined in: [src/results/types.ts:29](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L29)

Zero-based index of the modifier in the owning node's deduplicated modifier array.

***

### ruleIndex?

> `readonly` `optional` **ruleIndex?**: `number`

Defined in: [src/results/types.ts:33](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L33)

Zero-based index of the rule that formed the set, when the modifier has rules.

***

### setIndex

> `readonly` **setIndex**: `number`

Defined in: [src/results/types.ts:31](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L31)

Zero-based set identifier unique across the modifier's application, including across target rules.

***

### value

> `readonly` **value**: `number`

Defined in: [src/results/types.ts:35](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L35)

The shared value when the set was formed, even if the item changes later.
