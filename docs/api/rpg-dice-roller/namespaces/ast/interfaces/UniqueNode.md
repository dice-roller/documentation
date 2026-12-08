[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / UniqueNode

# Interface: UniqueNode

Defined in: [src/ast/nodes.ts:338](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L338)

`u`, `uo` and numeric uniqueness limits.

## Properties

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:342](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L342)

***

### limit?

> `readonly` `optional` **limit?**: `number`

Defined in: [src/ast/nodes.ts:344](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L344)

Maximum additional re-rolls per duplicate die; omitted limits use the context cap.

***

### name

> `readonly` **name**: `"unique"`

Defined in: [src/ast/nodes.ts:340](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L340)

***

### once

> `readonly` **once**: `boolean`

Defined in: [src/ast/nodes.ts:341](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L341)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:339](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L339)
