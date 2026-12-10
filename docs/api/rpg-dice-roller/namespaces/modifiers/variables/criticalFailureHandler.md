[@dice-roller/rpg-dice-roller](../../../../index.md) / [modifiers](../index.md) / criticalFailureHandler

# Variable: criticalFailureHandler

> `const` **criticalFailureHandler**: [`ModifierHandler`](../interfaces/ModifierHandler.md)\<[`CriticalFailureNode`](../../ast/interfaces/CriticalFailureNode.md)\>

Defined in: [src/modifiers/handlers/critical-failure.ts:12](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/modifiers/handlers/critical-failure.ts#L12)

`cf`, `cf<3`, `cf#2`: flags rolls that meet the compare point (the die's min by default)
as `critical-failure`. With `#size`, only complete sets of included dice with equal current
values qualify. Set memberships are recorded when the source modifier index is available.

Flags and memberships are presentational and leave values and totals intact.
