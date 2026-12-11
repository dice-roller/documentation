[@dice-roller/rpg-dice-roller](../../../../index.md) / [modifiers](../index.md) / explodeHandler

# Variable: explodeHandler

> `const` **explodeHandler**: [`ModifierHandler`](../interfaces/ModifierHandler.md)\<[`ExplodeNode`](../../ast/interfaces/ExplodeNode.md)\>

Defined in: [src/modifiers/handlers/explode.ts:48](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/modifiers/handlers/explode.ts#L48)

`!`, `!!`, `!p`, `!!p`: rolls another die whenever a roll matches the compare point (the die's max
by default), up to the modifier limit or `ctx.limits.maxIterations` times per initial die (default
1000 generations). `:amount` generates that many children per match, visited depth-first.
At the per-die generation limit the last extra roll is retained even if it matches. If the
per-pool generated-roll budget is spent, pending branches stop and only dice that actually
generated children are flagged as triggers.

With `#size` or bare `#`, only complete sets of included, equal-valued dice explode.
Each set generates all its children in a single budgeted batch, or is skipped.
Children from all successful sets form the next generation, and the limit bounds
additional generations across the pool. Draws visit sets in input order within a
generation, while results list each root and its descendants in depth-first order.

- compound (`!!`): adds the extra rolls to the original roll (flags `explode` and `compound`)
- penetrate (`p`): subtracts 1 from each extra roll (flag `penetrate`); whether it explodes
  again is checked before subtracting
- otherwise each extra roll is a new die result, after the roll that exploded (flag `explode`)

## Throws

the pool die or required draw callback (`rollDie` or, with matching,
  `rollBatch`) is missing, or a non-empty pool's die can only roll one value
