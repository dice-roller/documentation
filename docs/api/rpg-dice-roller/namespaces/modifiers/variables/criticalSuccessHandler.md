[@dice-roller/rpg-dice-roller](../../../../index.md) / [modifiers](../index.md) / criticalSuccessHandler

# Variable: criticalSuccessHandler

> `const` **criticalSuccessHandler**: [`ModifierHandler`](../interfaces/ModifierHandler.md)\<[`CriticalSuccessNode`](../../ast/interfaces/CriticalSuccessNode.md)\>

Defined in: [src/modifiers/handlers/critical-success.ts:13](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/modifiers/handlers/critical-success.ts#L13)

Flags rolls that meet the compare point (the die's max by default) as `critical-success`.
`cs#2` matches complete pairs, while `cs#` matches all occurrences of a repeated
value. Only included dice qualify for sets, based on their current values.
Set memberships are recorded when the source modifier index is available.

Flags and memberships are presentational and leave values and totals intact.
