[@dice-roller/rpg-dice-roller](../../../../index.md) / [results](../index.md) / GroupResult

# Interface: GroupResult

Defined in: [src/results/types.ts:98](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L98)

A group of evaluated members after its modifiers have been applied.

## Properties

### members

> `readonly` **members**: readonly [`GroupMemberResult`](GroupMemberResult.md)[]

Defined in: [src/results/types.ts:103](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L103)

***

### modifierArguments?

> `readonly` `optional` **modifierArguments?**: readonly [`ModifierArgumentResult`](ModifierArgumentResult.md)[]

Defined in: [src/results/types.ts:105](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L105)

Evaluated Keep/Drop expressions, in modifier execution order; omitted for numeric modifiers.

***

### node

> `readonly` **node**: [`GroupNode`](../../ast/interfaces/GroupNode.md)

Defined in: [src/results/types.ts:100](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L100)

***

### type

> `readonly` **type**: `"group"`

Defined in: [src/results/types.ts:99](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L99)

***

### value

> `readonly` **value**: `number`

Defined in: [src/results/types.ts:102](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L102)

The sum of `calculationValue` for members included in the total.
