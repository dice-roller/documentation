# Modifiers

Modifiers change how dice rolls behave, how their results contribute to the total, or how they are displayed.

Add modifiers after the dice notation. You can combine different modifiers to apply several rules to the same set of dice:

```javascript
5d10!k2 // Explode rolls of 10, then keep the highest two results
```

This example combines [Explode](explode.md) with [Keep](keep-drop.md#keep).

::: info Modifiers and roll groups
All modifiers work with individual dice pools, but not all can be applied directly to [roll groups](../roll-groups.md).

Each modifier page indicates whether it supports groups. Supported modifiers link to their group-specific behaviour, which may differ from how they work with individual dice.
:::

The `Notation:` labels on the modifier pages use the [notation declaration conventions](../index.md#reading-notation-declarations) to show required and optional parts. The examples use actual dice notation.

## Available modifiers

:modifier-list:

::: tip Missing a modifier?
If your game uses a modifier that is not supported, [let us know](https://github.com/dice-roller/rpg-dice-roller/issues).
:::

## Modifier execution order

::: warning Modifier order
Modifiers run in a specific execution order, regardless of where you place them in the notation.

Each modifier has an `order` value. Lower values run first, and the modifiers in the table above follow the default execution order.

For example, [Explode](explode.md) has an order of :modifier-order explode:, while [Drop](keep-drop.md#drop) has an order of :modifier-order drop:. Both expressions below therefore apply Explode to matching results first, then Drop to exclude the lowest result:

```javascript
4d6!d1
4d6d1!
```

Changing their position in the notation does not change their execution order. You can [customise the modifier execution order](../../customisation/modifiers.md#modifier-execution-order) if your game requires different behaviour.
:::

## Compare points

A compare point defines a condition using a comparison operator followed by a number. The number can be negative or fractional.

For example, `>=5` means “greater than or equal to 5”. In `dF<=-0.5`, a Fudge result of `-1` counts as a success.

| Operator | Meaning |
| --- | --- |
| `=` | Equal to |
| `!=` or `<>` | Not equal to |
| `<` | Less than |
| `>` | Greater than |
| `<=` | Less than or equal to |
| `>=` | Greater than or equal to |

Compare points let you change the conditions used by modifiers:

```javascript
d6!=3   // Explode on results equal to 3
d10!>=5 // Explode on results greater than or equal to 5
d6!!>4  // Compound on results greater than 4
d6!<>4  // Explode on results not equal to 4
d4r<3   // Re-roll results less than 3
```

These examples use [Explode](explode.md), [Compound](explode.md#compound) and [Re-roll](re-roll.md).

Compare points are also used directly for [target success](target.md#target-success-dice-pool) and [target failure](target.md#target-failure-dice-pool) conditions.

::: roller d4r<3 :::

### Not equal to

**Notation:** `!=` / `<>`

Both operators express “not equal to”, but `!=` can be ambiguous because `!` is also the notation for [Explode](explode.md).

Immediately after dice notation, `!=` is interpreted as Explode followed by an equality condition:

```javascript
2d6!=4 // Explode on results equal to 4
2d6<>4 // Count results not equal to 4 as successes
```

The second expression uses [Target Success](target.md#target-success-dice-pool).

Similarly, adding `!=` after Explode produces `!!=`, which is interpreted as [Compound](explode.md#compound) followed by an equality condition:

```javascript
2d6!!=4 // Compound on results equal to 4
2d6!<>4 // Explode on results not equal to 4
```

Use `<>` in these situations to make the intended condition unambiguous.

With modifiers such as [Re-roll](re-roll.md), either form can be used:

```javascript
d6r!=3 // Re-roll results not equal to 3
d6r<>3 // Equivalent to d6r!=3
```

## Repeating modifier limits

[Matching-batch explode](matching-batch-explode.md), [Explode](explode.md), [Re-roll](re-roll.md) and [Unique](unique.md) have safety limits as well as their optional notation limits:

| Setting | Default | Applies to |
| --- | --- | --- |
| `maxIterations` | `1,000` | Extra batches per pool for `!m`. Extra generations per pool for matching-set explosions and re-rolls. Generations per original die for ordinary Explode and Re-roll. Retries per result for Unique. |
| `maxGeneratedRolls` | `1,000,000` | All additional dice rolled by repeating modifiers within one dice pool. |

An explicit notation limit cannot exceed `maxIterations`: the lower value is used. Without a notation limit, `maxIterations` applies. The initial rolls do not count towards either repeating limit.

With the default one-die amount, `d10!>0` produces one initial result and `1,000` extra results. An amount greater than one can generate many more dice within the same number of generations, so `maxGeneratedRolls` also caps the total work.

Repeating modifiers share the generated-roll allowance within the same pool, including discarded re-rolls. Each pool has a separate allowance. When it runs out, modifiers stop drawing dice and keep the results reached so far, even if a condition still matches or a duplicate remains. Ordinary Explode and Re-roll with `:amount` can produce fewer dice than requested if the allowance runs out part-way through. Matching-set explosions and re-rolls require enough allowance for a complete set, and `!m` requires enough for a complete batch.

You can [configure these limits](../../usage/roll-options.md#roll-limits) when creating a roll or roller. For example:

```javascript
const result = new Roll('4d6!2:3', {
  limits: {
    maxIterations: 10,
    maxGeneratedRolls: 5000,
  },
});
```

The notation still limits each explosion branch to two generations; `maxIterations: 10` does not increase it.
