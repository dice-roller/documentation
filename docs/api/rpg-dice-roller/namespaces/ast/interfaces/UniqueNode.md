[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / UniqueNode

# Interface: UniqueNode

Defined in: [src/ast/nodes.ts:347](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L347)

`u`, `uo` and numeric uniqueness limits.

## Properties

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:351](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L351)

***

### limit?

> `readonly` `optional` **limit?**: `number`

Defined in: [src/ast/nodes.ts:353](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L353)

Maximum additional re-rolls per duplicate die; omitted limits use the context cap.

***

### name

> `readonly` **name**: `"unique"`

Defined in: [src/ast/nodes.ts:349](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L349)

***

### once

> `readonly` **once**: `boolean`

Defined in: [src/ast/nodes.ts:350](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L350)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:348](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L348)
