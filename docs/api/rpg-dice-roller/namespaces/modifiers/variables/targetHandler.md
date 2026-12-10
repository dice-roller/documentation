[@dice-roller/rpg-dice-roller](../../../../index.md) / [modifiers](../index.md) / targetHandler

# Variable: targetHandler

> `const` **targetHandler**: [`ModifierHandler`](../interfaces/ModifierHandler.md)\<[`TargetNode`](../../ast/interfaces/TargetNode.md)\>

Defined in: [src/modifiers/handlers/target.ts:29](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/modifiers/handlers/target.ts#L29)

Counts weighted successes and failures, e.g. `>=8:2f<=2` or `>=6=10:2#2`.

Later rules claim items before earlier rules. A matching rule claims complete sets of
included items with equal current values. Ordinary rules still score and flag excluded
items. Groups score their immediate members.

Direct calls without a modifier index score items and retain their existing memberships.
Recording new memberships and clearing old ones requires the source modifier index.
