[@dice-roller/rpg-dice-roller](../../../../index.md) / [results](../index.md) / PoolResult

# Interface: PoolResult

Defined in: [src/results/types.ts:85](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L85)

A pool's evaluated quantity, die arguments, die snapshot and modified rolls.

## Properties

### die

> `readonly` **die**: [`DieSnapshot`](../../dice/interfaces/DieSnapshot.md)

Defined in: [src/results/types.ts:94](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L94)

The values of the die the factory created, for presenters.

***

### dieArgs

> `readonly` **dieArgs**: readonly [`ExpressionResult`](../../../../type-aliases/ExpressionResult.md)[]

Defined in: [src/results/types.ts:92](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L92)

The evaluated `node.die.args`, e.g. the `6` in `d6` or the `(2+3)` in `d(2+3)`.

***

### modifierArguments?

> `readonly` `optional` **modifierArguments?**: readonly [`ModifierArgumentResult`](ModifierArgumentResult.md)[]

Defined in: [src/results/types.ts:97](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L97)

Evaluated Keep/Drop expressions, in modifier execution order; omitted for numeric modifiers.

***

### node

> `readonly` **node**: [`PoolNode`](../../ast/interfaces/PoolNode.md)

Defined in: [src/results/types.ts:87](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L87)

***

### qty

> `readonly` **qty**: [`ExpressionResult`](../../../../type-aliases/ExpressionResult.md)

Defined in: [src/results/types.ts:90](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L90)

***

### rolls

> `readonly` **rolls**: readonly [`DieResult`](DieResult.md)[]

Defined in: [src/results/types.ts:95](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L95)

***

### type

> `readonly` **type**: `"pool"`

Defined in: [src/results/types.ts:86](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L86)

***

### value

> `readonly` **value**: `number`

Defined in: [src/results/types.ts:89](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L89)

The sum of `calculationValue` for the rolls that are `useInTotal`.
