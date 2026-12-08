[@dice-roller/rpg-dice-roller](../index.md) / ConciseGroupResult

# Interface: ConciseGroupResult

Defined in: [src/serialization/formats.ts:54](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/serialization/formats.ts#L54)

Overrides for a group's finished members, indexed by their position in the notation.

## Properties

### members?

> `readonly` `optional` **members?**: `Readonly`\<`Record`\<`number`, `Partial`\<[`ScoredItem`](../rpg-dice-roller/namespaces/results/interfaces/ScoredItem.md)\>\>\>

Defined in: [src/serialization/formats.ts:58](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/serialization/formats.ts#L58)

Finished scoring fields, including any matching memberships, keyed by original member index.

***

### order?

> `readonly` `optional` **order?**: readonly `number`[]

Defined in: [src/serialization/formats.ts:56](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/serialization/formats.ts#L56)

A permutation of member indexes in the order they should appear in the result.
