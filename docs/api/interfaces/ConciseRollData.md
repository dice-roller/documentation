[@dice-roller/rpg-dice-roller](../index.md) / ConciseRollData

# Interface: ConciseRollData

Defined in: [src/serialization/formats.ts:62](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/serialization/formats.ts#L62)

Hand-written, evaluated results that can be expanded into a roll snapshot.

## Properties

### groups?

> `readonly` `optional` **groups?**: `Readonly`\<`Record`\<`number`, [`ConciseGroupResult`](ConciseGroupResult.md)\>\>

Defined in: [src/serialization/formats.ts:68](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/serialization/formats.ts#L68)

Overrides keyed by the group's zero-based encounter index.

***

### notation

> `readonly` **notation**: `string`

Defined in: [src/serialization/formats.ts:64](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/serialization/formats.ts#L64)

***

### rolls

> `readonly` **rolls**: readonly (readonly [`ConciseDieResult`](../type-aliases/ConciseDieResult.md)[])[]

Defined in: [src/serialization/formats.ts:66](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/serialization/formats.ts#L66)

One array per visited pool, with the parent before any pools in its parameters.

***

### type?

> `readonly` `optional` **type?**: `undefined`

Defined in: [src/serialization/formats.ts:63](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/serialization/formats.ts#L63)
