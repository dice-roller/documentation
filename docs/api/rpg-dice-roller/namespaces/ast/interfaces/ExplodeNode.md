[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / ExplodeNode

# Interface: ExplodeNode

Defined in: [src/ast/nodes.ts:244](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L244)

`!`, `!!` (compound), `!p` (penetrate), `!!p`, each with an optional matching suffix.

## Properties

### amount?

> `readonly` `optional` **amount?**: `number`

Defined in: [src/ast/nodes.ts:253](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L253)

Number of child dice generated for each matching roll; omitted amounts use 1.

***

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:249](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L249)

***

### compound

> `readonly` **compound**: `boolean`

Defined in: [src/ast/nodes.ts:247](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L247)

***

### limit?

> `readonly` `optional` **limit?**: `number`

Defined in: [src/ast/nodes.ts:251](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L251)

Maximum additional generations per initial die, or across the pool with matching.

***

### matchSize?

> `readonly` `optional` **matchSize?**: [`MatchSize`](../type-aliases/MatchSize.md)

Defined in: [src/ast/nodes.ts:255](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L255)

Restricts explosions to complete equal-valued sets in each generation.

***

### name

> `readonly` **name**: `"explode"`

Defined in: [src/ast/nodes.ts:246](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L246)

***

### penetrate

> `readonly` **penetrate**: `boolean`

Defined in: [src/ast/nodes.ts:248](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L248)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:245](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L245)
