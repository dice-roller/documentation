[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / CriticalFailureNode

# Interface: CriticalFailureNode

Defined in: [src/ast/nodes.ts:363](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L363)

`cf[comparePoint][#size]`, defaulting to the resolved die's minimum.
Write an adjacent Target first, as in `6d10>=6cf=1#2`.

## Properties

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:366](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L366)

***

### matchSize?

> `readonly` `optional` **matchSize?**: `number`

Defined in: [src/ast/nodes.ts:368](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L368)

A safe integer of at least 2. Only complete sets of included, equal-valued dice qualify.

***

### name

> `readonly` **name**: `"critical-failure"`

Defined in: [src/ast/nodes.ts:365](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L365)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:364](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L364)
