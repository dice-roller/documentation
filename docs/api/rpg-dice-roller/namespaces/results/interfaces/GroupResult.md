[@dice-roller/rpg-dice-roller](../../../../index.md) / [results](../index.md) / GroupResult

# Interface: GroupResult

Defined in: [src/results/types.ts:115](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L115)

A group of evaluated members after its modifiers have been applied.

## Properties

### members

> `readonly` **members**: readonly [`GroupMemberResult`](GroupMemberResult.md)[]

Defined in: [src/results/types.ts:120](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L120)

***

### modifierArguments?

> `readonly` `optional` **modifierArguments?**: readonly [`ModifierArgumentResult`](ModifierArgumentResult.md)[]

Defined in: [src/results/types.ts:122](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L122)

Evaluated Keep/Drop expressions, in modifier execution order; omitted for numeric modifiers.

***

### node

> `readonly` **node**: [`GroupNode`](../../ast/interfaces/GroupNode.md)

Defined in: [src/results/types.ts:117](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L117)

***

### type

> `readonly` **type**: `"group"`

Defined in: [src/results/types.ts:116](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L116)

***

### value

> `readonly` **value**: `number`

Defined in: [src/results/types.ts:119](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L119)

The sum of `calculationValue` for members included in the total.
