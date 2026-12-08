[@dice-roller/rpg-dice-roller](../../../../index.md) / [results](../index.md) / ConditionalResult

# Interface: ConditionalResult

Defined in: [src/results/types.ts:168](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L168)

A check and its one evaluated branch.

## Properties

### condition

> `readonly` **condition**: [`ExpressionResult`](../../../../type-aliases/ExpressionResult.md)

Defined in: [src/results/types.ts:172](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L172)

***

### node

> `readonly` **node**: [`ConditionalNode`](../../ast/interfaces/ConditionalNode.md)

Defined in: [src/results/types.ts:170](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L170)

***

### selectedBranch

> `readonly` **selectedBranch**: `"true"` \| `"false"`

Defined in: [src/results/types.ts:173](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L173)

***

### selectedResult

> `readonly` **selectedResult**: [`ExpressionResult`](../../../../type-aliases/ExpressionResult.md)

Defined in: [src/results/types.ts:174](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L174)

***

### type

> `readonly` **type**: `"conditional"`

Defined in: [src/results/types.ts:169](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L169)

***

### value

> `readonly` **value**: `number`

Defined in: [src/results/types.ts:171](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/results/types.ts#L171)
