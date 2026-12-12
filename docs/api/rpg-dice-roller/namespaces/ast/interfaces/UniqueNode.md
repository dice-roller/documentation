[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / UniqueNode

# Interface: UniqueNode

Defined in: [src/ast/nodes.ts:349](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L349)

`u`, `uo` and numeric uniqueness limits.

## Properties

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:353](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L353)

***

### limit?

> `readonly` `optional` **limit?**: `number`

Defined in: [src/ast/nodes.ts:355](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L355)

Maximum additional re-rolls per duplicate die; omitted limits use the context cap.

***

### name

> `readonly` **name**: `"unique"`

Defined in: [src/ast/nodes.ts:351](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L351)

***

### once

> `readonly` **once**: `boolean`

Defined in: [src/ast/nodes.ts:352](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L352)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:350](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L350)
