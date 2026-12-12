[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / ReRollNode

# Interface: ReRollNode

Defined in: [src/ast/nodes.ts:335](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L335)

`r`, `ro` and numeric re-roll limits.

## Properties

### amount?

> `readonly` `optional` **amount?**: `number`

Defined in: [src/ast/nodes.ts:343](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L343)

Number of replacement dice generated for each matching roll; omitted amounts use 1.

***

### comparePoint?

> `readonly` `optional` **comparePoint?**: [`ComparePoint`](ComparePoint.md)

Defined in: [src/ast/nodes.ts:339](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L339)

***

### limit?

> `readonly` `optional` **limit?**: `number`

Defined in: [src/ast/nodes.ts:341](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L341)

Maximum additional generations per die, or across the pool with matching.

***

### matchSize?

> `readonly` `optional` **matchSize?**: [`MatchSize`](../type-aliases/MatchSize.md)

Defined in: [src/ast/nodes.ts:345](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L345)

Require complete equal-valued sets in each generation. Bare `#` uses "any".

***

### name

> `readonly` **name**: `"re-roll"`

Defined in: [src/ast/nodes.ts:337](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L337)

***

### once

> `readonly` **once**: `boolean`

Defined in: [src/ast/nodes.ts:338](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L338)

***

### type

> `readonly` **type**: `"modifier"`

Defined in: [src/ast/nodes.ts:336](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L336)
