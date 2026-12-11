[@dice-roller/rpg-dice-roller](../../../../index.md) / [modifiers](../index.md) / criticalFailureHandler

# Variable: criticalFailureHandler

> `const` **criticalFailureHandler**: [`ModifierHandler`](../interfaces/ModifierHandler.md)\<[`CriticalFailureNode`](../../ast/interfaces/CriticalFailureNode.md)\>

Defined in: [src/modifiers/handlers/critical-failure.ts:13](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/modifiers/handlers/critical-failure.ts#L13)

Flags rolls that meet the compare point (the die's min by default) as `critical-failure`.
`cf#2` matches complete pairs, while `cf#` matches all occurrences of a repeated
value. Only included dice qualify for sets, based on their current values.
Set memberships are recorded when the source modifier index is available.

Flags and memberships are presentational and leave values and totals intact.
