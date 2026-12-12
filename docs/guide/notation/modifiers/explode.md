# Explode

**Notation:** :modifier-notation explode:

**[Order](index.md#modifier-execution-order):** :modifier-order explode:

**Group support:** No

Exploding dice generate an extra roll whenever a result matches a condition. By default, a die explodes when it rolls its highest possible value.

Add `!` after the dice notation:

```javascript
4d10! // Roll four ten-sided dice, exploding any rolls of 10
```

Each extra roll is added to the results. If it also matches the condition, it explodes again:

```javascript
2d6!: [4, 6!, 6!, 2] = 18
```

Here, the original dice rolled `4` and `6`. The `6` exploded, producing another `6`, which exploded again and produced a `2`.

Results that trigger an extra roll are marked with `!`.

Use a [compare point](index.md#compare-points) to change which values explode:

```javascript
2d6!=5   // Explode on rolls equal to 5
2d6!>4   // Explode on rolls greater than 4
4d10!<=3 // Explode on rolls less than or equal to 3
```

::: roller 4d10!<=3 :::

::: warning Exploding with “not equal to”
To explode on values that are not equal to a number, use `<>` rather than `!=`.

Following `!` with `!=` produces `!!=`, which is interpreted as [Compound](#compound) with an equality condition:

```javascript
2d6!!=4 // Compound on rolls equal to 4
2d6!<>4 // Explode on rolls not equal to 4
```

See [Not equal to](index.md#not-equal-to) for more examples.
:::

## Limiting explosions <Badge text="New in v6" vertical="middle"/>

Put a number immediately after the modifier to cap the additional generations. Without a matching suffix, each original die has its own limit. The initial roll does not count towards the limit:

```javascript
d6!1    // Explode at most once
d6!3>=5 // Explode on 5 or 6, at most three times per original die
```

Rolling stops earlier if a result no longer matches the condition. At the limit, the last result is kept even if it still matches:

```javascript
d6!2: [6!, 6!, 6] = 18
```

Here, the original `6` generates another `6`, which generates a final `6`. The limit prevents that final result from exploding again.

The same syntax works for all variants: `d6!!2`, `d6!p2` and `d6!!p2`. Each original die has its own limit, so `2d6!2` can produce up to six results when rolling one extra die per explosion.

Limits must be positive safe integers, written without leading zeros. [Safety limits](index.md#repeating-modifier-limits) still apply, including when you omit a numeric limit.

::: roller 2d6!2 :::

## Multiple dice per explosion <Badge text="New in v6" vertical="middle"/>

Add `:amount` to roll several extra dice whenever a result explodes. The amount defaults to `1` and must be a positive safe integer, written without leading zeros.

| Notation | Behaviour |
| --- | --- |
| `d6!2` | Roll one extra die per explosion, for up to two generations. |
| `d6!:2` | Roll two extra dice per explosion, using the default generation limit. |
| `d6!2:3` | Roll three extra dice per explosion, for up to two generations. |
| `d6!2:3>=5` | The same, exploding on 5 or 6. |

Write the modifier, limit, amount, compare point, then any matching suffix. For example, a single generation of two extra dice could produce:

```javascript
d6!1:2: [6!, 2, 5] = 13
```

Each extra die can also explode, but inherits the remaining generation limit. With `d6!2:3`, the original die can generate three children, and each child can generate three more. This permits up to `13` results per original die, rather than only two extra rolls.

All initial dice are rolled first. Without a matching suffix, extra dice are drawn one branch at a time in original-die order. Each child's descendants are drawn before its next sibling.

Use the same amount syntax with `!!`, `!p` and `!!p`. Compounding combines the original die and all its descendants into one result. Penetrating subtracts `1` from every extra die and checks its raw value for further explosions.

::: roller 2d6!2:2 :::

## Matching-set explosions

Add `#size` or bare `#` after the explosion's compare point to require a set of equal-valued dice. The compare point defaults to the die's highest possible face. Only included dice that meet that condition can join a set.

| Notation | Behaviour |
| --- | --- |
| `6d6!#2` | Explode complete pairs of sixes. |
| `6d6!#3` | Explode complete triples of sixes. |
| `6d6!#` | Explode all sixes if at least two appear. |
| `6d6!>=4#` | Explode every four, five or six whose value appears at least twice. |
| `6d6!2#2` | Explode complete pairs of sixes for up to two extra generations. |
| `6d6!:2=6#2` | Draw two children per die in each complete pair of sixes. |

A fixed size must be a safe integer of at least `2`. Each complete set of that size can explode, and any leftover dice of the same face stay in the results. Bare `#` makes one set per eligible value with at least two dice.

All children drawn in one generation form the next matching pool, even when they came from different sets. A set can only contain dice from the same generation. The numeric limit counts additional generations across the whole pool, subject to `maxIterations`. Eligible dice in the last generation are kept without triggering another explosion.

The amount applies to **each matched die**, so a pair with `:2` needs four extra rolls. The entire set must fit the remaining [generated-roll budget](index.md#repeating-modifier-limits). If a set cannot fit, it is skipped without explosion flags or memberships, and smaller sets later in the generation can still explode.

Draws follow the order of each set's first member, then the order of dice in the set and children per die. The displayed results follow each original die with its own descendants, visiting each child's descendants before moving to its next sibling.

The suffix works with [Compound](#compound) (`!!#2`), [Penetrate](#penetrate) (`!p#2`) and both together (`!!p#2`). Each compound result adds only its own descendants and retains their distinct [matching memberships](../../usage/working-with-results.md#matching-set-memberships). Penetrating dice match again using their raw faces before the subtraction.

To count successes after matching explosions, use `6d6!>=4#>=4`. The first `>=4` limits explosions to matching fours, fives and sixes. The final `>=4` counts all results of four or higher as successes.

For example, an initial roll of `[6, 4, 6, 3, 4, 2]` has a set of sixes and a set of fours. The sixes draw `[5, 1]` and the fours draw `[3, 5]`. The two fives in that new pool match and draw `[2, 4]`. There are seven successes:

```javascript
6d6!>=4#>=4: [6!*, 5!*, 2, 4!*, 3, 6!*, 1, 3, 4!*, 5!*, 4*, 2] = 7
```

::: roller 6d6!>=4#>=4 :::

## Compound

**Notation:** :modifier-notation compound:

**[Order](index.md#modifier-execution-order):** :modifier-order explode:

**Group support:** No

Compounding works like [Explode](#explode), but combines each original roll and its extra rolls into a single result.

Use `!!` instead of `!`:

```javascript
// Exploding lists the extra rolls separately
2d6!: [4, 6!, 6!, 2] = 18

// Compounding combines each chain into one result
2d6!!: [4, 14!!] = 18
```

The total is the same, but later modifiers act on the combined results. For example, [Keep](keep-drop.md#keep) treats `14` as one result rather than considering `6`, `6` and `2` separately.

Compounded results are marked with `!!`.

Use a [compare point](index.md#compare-points) to change which values trigger another roll:

```javascript
2d6!!=5   // Compound on rolls equal to 5
2d6!!>4   // Compound on rolls greater than 4
4d10!!<=3 // Compound on rolls less than or equal to 3
```

::: roller 4d10!!<=3 :::

## Penetrate

**Notation:** :modifier-notation penetrate:

**[Order](index.md#modifier-execution-order):** :modifier-order explode:

**Group support:** No

Penetrating works like [Explode](#explode), but subtracts `1` from each extra roll. The original rolls are unchanged.

Use `!p` after the dice notation:

```javascript
2d6!p
```

Whether an extra roll triggers another explosion is checked **before** subtracting `1`.

For example, suppose the original dice roll `6` and `1`. The `6` generates extra rolls of `6`, `6` and `4`:

```javascript
2d6!p: [6!p, 5!p, 5!p, 3, 1] = 20
```

The extra rolls contribute `5`, `5` and `3` after subtracting `1`. Both extra rolls of `6` still trigger another explosion.

Use `!!p` to combine Penetrate with [Compound](#compound):

```javascript
// The same rolls, combined into one result per original die
2d6!!p: [19!!p, 1] = 20
```

Use a [compare point](index.md#compare-points) to change which values trigger another roll:

```javascript
2d6!p=5   // Penetrate on rolls equal to 5
2d6!!p>4  // Penetrate and compound on rolls greater than 4
4d10!p<=3 // Penetrate on rolls less than or equal to 3
```

::: roller 4d10!p<=3 :::
