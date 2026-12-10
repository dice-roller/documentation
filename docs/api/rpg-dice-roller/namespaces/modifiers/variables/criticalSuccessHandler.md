[@dice-roller/rpg-dice-roller](../../../../index.md) / [modifiers](../index.md) / criticalSuccessHandler

# Variable: criticalSuccessHandler

> `const` **criticalSuccessHandler**: [`ModifierHandler`](../interfaces/ModifierHandler.md)\<[`CriticalSuccessNode`](../../ast/interfaces/CriticalSuccessNode.md)\>

Defined in: [src/modifiers/handlers/critical-success.ts:12](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/modifiers/handlers/critical-success.ts#L12)

`cs`, `cs>18`, `cs#2`: flags rolls that meet the compare point (the die's max by default)
as `critical-success`. With `#size`, only complete sets of included dice with equal current
values qualify. Set memberships are recorded when the source modifier index is available.

Flags and memberships are presentational and leave values and totals intact.
