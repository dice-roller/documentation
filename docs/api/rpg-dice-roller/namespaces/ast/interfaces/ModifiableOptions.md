[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / ModifiableOptions

# Interface: ModifiableOptions

Defined in: [src/ast/builders.ts:102](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L102)

Options shared by pools and groups.

## Properties

### description?

> `optional` **description?**: `string` \| [`DescriptionNode`](DescriptionNode.md)

Defined in: [src/ast/builders.ts:106](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L106)

Text is trimmed and must be nonempty; a string is stored as an `inline` description.

***

### modifiers?

> `optional` **modifiers?**: readonly [`ModifierNode`](../type-aliases/ModifierNode.md)[]

Defined in: [src/ast/builders.ts:104](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L104)

Repeated names use the last node at the first position; keep and drop are keyed by end.
