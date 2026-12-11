[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / TargetRule

# Interface: TargetRule

Defined in: [src/ast/nodes.ts:276](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L276)

A target rule that can apply to individual items or complete sets of equal-valued items.

## Properties

### amount?

> `readonly` `optional` **amount?**: `number`

Defined in: [src/ast/nodes.ts:282](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L282)

The score magnitude per claimed item, a whole number from 1 to 10. Defaults to 1.

***

### comparePoint

> `readonly` **comparePoint**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:280](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L280)

The comparison applied to each item's current value.

***

### kind

> `readonly` **kind**: `"success"` \| `"failure"`

Defined in: [src/ast/nodes.ts:278](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L278)

Whether the rule contributes a positive or negative score.

***

### matchSize?

> `readonly` `optional` **matchSize?**: [`MatchSize`](../type-aliases/MatchSize.md)

Defined in: [src/ast/nodes.ts:287](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L287)

If supplied, claim only complete sets of equal-valued items with `useInTotal: true`.
Unclaimed items remain available to earlier rules.
