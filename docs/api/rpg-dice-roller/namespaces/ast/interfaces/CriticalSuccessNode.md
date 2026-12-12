[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / CriticalSuccessNode

# Interface: CriticalSuccessNode

Defined in: [src/ast/nodes.ts:361](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L361)

`cs[comparePoint][#size]` or `cs[comparePoint]#`, defaulting to the resolved die's maximum.

## Properties

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:364](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L364)

***

### matchSize?

> `readonly` `optional` **matchSize?**: [`MatchSize`](../type-aliases/MatchSize.md)

Defined in: [src/ast/nodes.ts:366](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L366)

Only complete sets of included, equal-valued dice qualify when supplied.

***

### name

> `readonly` **name**: `"critical-success"`

Defined in: [src/ast/nodes.ts:363](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L363)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:362](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L362)
