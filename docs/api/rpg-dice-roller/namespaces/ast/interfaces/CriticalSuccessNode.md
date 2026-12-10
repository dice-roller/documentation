[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / CriticalSuccessNode

# Interface: CriticalSuccessNode

Defined in: [src/ast/nodes.ts:351](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L351)

`cs[comparePoint][#size]`, defaulting to the resolved die's maximum.
Write an adjacent Target first, as in `6d10>=6=10:2#2cs=10#2`.

## Properties

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:354](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L354)

***

### matchSize?

> `readonly` `optional` **matchSize?**: `number`

Defined in: [src/ast/nodes.ts:356](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L356)

A safe integer of at least 2. Only complete sets of included, equal-valued dice qualify.

***

### name

> `readonly` **name**: `"critical-success"`

Defined in: [src/ast/nodes.ts:353](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L353)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:352](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L352)
