[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / MatchSize

# Type Alias: MatchSize

> **MatchSize** = `number` \| `"any"`

Defined in: [src/ast/nodes.ts:271](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/nodes.ts#L271)

A safe integer of at least 2 creates complete sets of that size (`#2`, `#3`, etc.).
`"any"` (bare `#`) groups all eligible occurrences of each value into one set
when at least two occur. Omitting the size applies the modifier to individual items.
