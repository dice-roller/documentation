[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / TargetNode

# Interface: TargetNode

Defined in: [src/ast/nodes.ts:287](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L287)

Counts successes and failures. Later rules claim available items before earlier rules.

In `4d10>=6=10:2#2`, each complete pair of 10s contributes four successes.
Any unpaired 10 still scores one success under `>=6`.

## Properties

### name

> `readonly` **name**: `"target"`

Defined in: [src/ast/nodes.ts:289](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L289)

***

### rules

> `readonly` **rules**: readonly [`TargetRule`](TargetRule.md)[]

Defined in: [src/ast/nodes.ts:290](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L290)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:288](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L288)
