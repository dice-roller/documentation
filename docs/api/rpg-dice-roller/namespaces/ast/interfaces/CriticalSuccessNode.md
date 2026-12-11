[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / CriticalSuccessNode

# Interface: CriticalSuccessNode

Defined in: [src/ast/nodes.ts:357](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L357)

`cs[comparePoint][#size]` or `cs[comparePoint]#`, defaulting to the resolved die's maximum.

## Properties

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:360](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L360)

***

### matchSize?

> `readonly` `optional` **matchSize?**: [`MatchSize`](../type-aliases/MatchSize.md)

Defined in: [src/ast/nodes.ts:362](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L362)

Only complete sets of included, equal-valued dice qualify when supplied.

***

### name

> `readonly` **name**: `"critical-success"`

Defined in: [src/ast/nodes.ts:359](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L359)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:358](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L358)
