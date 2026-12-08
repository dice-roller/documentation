[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / ReRollNode

# Interface: ReRollNode

Defined in: [src/ast/nodes.ts:326](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L326)

`r`, `ro` and numeric re-roll limits.

## Properties

### amount?

> `readonly` `optional` **amount?**: `number`

Defined in: [src/ast/nodes.ts:334](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L334)

Number of replacement dice generated for each matching roll; omitted amounts use 1.

***

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:330](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L330)

***

### limit?

> `readonly` `optional` **limit?**: `number`

Defined in: [src/ast/nodes.ts:332](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L332)

Maximum additional re-rolls per die; omitted limits use the context cap.

***

### name

> `readonly` **name**: `"re-roll"`

Defined in: [src/ast/nodes.ts:328](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L328)

***

### once

> `readonly` **once**: `boolean`

Defined in: [src/ast/nodes.ts:329](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L329)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:327](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L327)
