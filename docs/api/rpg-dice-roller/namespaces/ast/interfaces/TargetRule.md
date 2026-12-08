[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / TargetRule

# Interface: TargetRule

Defined in: [src/ast/nodes.ts:267](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L267)

A target rule that can apply to individual items or complete sets of equal-valued items.

## Properties

### amount?

> `readonly` `optional` **amount?**: `number`

Defined in: [src/ast/nodes.ts:273](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L273)

The score magnitude per claimed item, a whole number from 1 to 10. Defaults to 1.

***

### comparePoint

> `readonly` **comparePoint**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:271](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L271)

The comparison applied to each item's current value.

***

### kind

> `readonly` **kind**: `"success"` \| `"failure"`

Defined in: [src/ast/nodes.ts:269](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L269)

Whether the rule contributes a positive or negative score.

***

### matchSize?

> `readonly` `optional` **matchSize?**: `number`

Defined in: [src/ast/nodes.ts:278](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L278)

If supplied, claim only complete sets of equal-valued items with `useInTotal: true`.
Must be a safe integer of at least 2. Incomplete sets remain available to earlier rules.
