[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / CriticalFailureNode

# Interface: CriticalFailureNode

Defined in: [src/ast/nodes.ts:368](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L368)

`cf[comparePoint][#size]` or `cf[comparePoint]#`, defaulting to the resolved die's minimum.

## Properties

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:371](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L371)

***

### matchSize?

> `readonly` `optional` **matchSize?**: [`MatchSize`](../type-aliases/MatchSize.md)

Defined in: [src/ast/nodes.ts:373](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L373)

Only complete sets of included, equal-valued dice qualify when supplied.

***

### name

> `readonly` **name**: `"critical-failure"`

Defined in: [src/ast/nodes.ts:370](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L370)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:369](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L369)
