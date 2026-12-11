[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / CriticalFailureNode

# Interface: CriticalFailureNode

Defined in: [src/ast/nodes.ts:370](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L370)

`cf[comparePoint][#size]` or `cf[comparePoint]#`, defaulting to the resolved die's minimum.

## Properties

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:373](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L373)

***

### matchSize?

> `readonly` `optional` **matchSize?**: [`MatchSize`](../type-aliases/MatchSize.md)

Defined in: [src/ast/nodes.ts:375](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L375)

Only complete sets of included, equal-valued dice qualify when supplied.

***

### name

> `readonly` **name**: `"critical-failure"`

Defined in: [src/ast/nodes.ts:372](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L372)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:371](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L371)
