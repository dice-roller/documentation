---
outline: [2, 3]
---

# Target success / failure

## Target success / Dice pool

**Notation:** :modifier-notation target-success:

**[Order](index.md#modifier-execution-order):** :modifier-order target:

**Group support:** [Yes](../roll-groups.md#target-success-dice-pool)

Count results that meet a condition instead of adding their values together.

Add a [compare point](index.md#compare-points) after the dice notation. Each matching result counts as `1` success; other results count as `0`.

To check the combined total of a pool, use an [expression comparison](../comparisons-and-ternaries.md#comparing-dice-totals).

For example, this rolls five ten-sided dice and counts results of `8` or higher:

```javascript
5d10>=8
```

Successful results are marked with `*`:

```javascript
2d6=6: [4, 6*] = 1
4d3>1: [1, 3*, 2*, 1] = 2
4d3<2: [1*, 3, 2, 1*] = 2
5d8>=5: [2, 4, 6*, 3, 8*] = 2
6d10<=4: [7, 2*, 10, 3*, 3*, 4*] = 4
```

Results excluded by [Keep](keep-drop.md#keep) or [Drop](keep-drop.md#drop) do not contribute to the success count.

::: roller 6d10<=4 :::

### Weighted successes <Badge text="New in v6" vertical="middle"/>

Add `:amount` after a condition to make each matching result worth more than one success. The amount must be a positive safe integer (from `1` to `9,007,199,254,740,991`, or JavaScript's `Number.MAX_SAFE_INTEGER`); leaving it out means `1`.

For example, count `8` or higher as a success, with each `10` worth two successes:

```javascript
6d10>=8=10:2: [7, 10**, 8*, 3, 10**, 9*] = 6
```

| Result | Contribution |
| --- | --- |
| `7` or `3` | `0` |
| `8` or `9` | `1` |
| `10` | `2` |

The default text presenter repeats `*` for up to ten successes; larger amounts use `*:<amount>`. The die still shows its rolled value: `10**` contributes `2`, rather than doubling the die's value to `20`, and `10*:100` contributes `100`.

As with other calculations, the total is subject to JavaScript's number precision limits.

You can weight every success, or add more conditions:

```javascript
5d6>=4:2     // Each result of 4 or higher contributes 2
6d10>=8>=9:2 // 8 contributes 1; 9 and 10 each contribute 2
4d6>=3>=5:3  // 3 and 4 each contribute 1; 5 and 6 each contribute 3
```

**The last matching condition in written order wins.** Contributions are not added together. In `6d10>=8=10:2`, a `10` matches both conditions but contributes `2`, not `3`. Reversing them to `6d10=10:2>=8` makes a `10` worth only `1`.

Results matching no condition contribute `0`. The same rules apply when combining successes with [failures](#target-failure-dice-pool).

::: roller 6d10>=8=10:2 :::

### Matching successes <Badge text="New in v6" vertical="middle"/>

Add `#size` after a compare point or after its `:amount` to score only complete sets of identical results. The size must be a safe integer of at least `2`. Each die in a complete set contributes the amount for that condition, which defaults to `1`.

`4d10>=6=10:2#2` counts each die of `6` or higher as one success and gives each `10` in a complete pair two successes. A pair contributes four successes in total. An unpaired `10` still counts as one success through `>=6`.

```javascript
4d10>=6=10:2#2: [2, 7*, 10**, 10**] = 5
```

::: roller 4d10>=6=10:2#2 :::

The compare point filters which values can form sets. For example, `6d6>=4#3` counts three successes for each complete triple of `4`s, `5`s or `6`s. Each set contains a single value, and any remaining dice score zero in this example.

Use bare `#` for variable-sized sets. Each eligible value that occurs at least twice forms one set containing all its available occurrences. For example, `6d6>=4#` groups the two `4`s and the three `5`s separately. The single `6` scores zero.

```javascript
6d6>=4#: [4*, 5*, 4*, 6, 5*, 5*] = 5
```

::: roller 6d6>=4# :::

Success and failure conditions claim results from last to first in written order. A result can be claimed once. Within a matching condition, sets are formed in the order results appear when Target runs. Unclaimed results are still available to earlier conditions.

Fixed and variable sizes can appear in the same target block. In `5d10>=6=10:2#=10:3#3`, five `10`s score `13`. The last condition claims a triple worth three successes per die, and the preceding condition claims the remaining pair for two successes per die. Reversing the matching conditions makes the bare `#` condition claim all five dice and score `10`.

Matching uses each die's current value when Target runs. Dice excluded by [Keep](keep-drop.md#keep) or [Drop](keep-drop.md#drop) cannot form matching sets. Ordinary conditions can still score and mark excluded dice, and those contributions are omitted from the total.

### Writing target conditions

**Notation:** :modifier-notation target:

Here, `<success>` and `<failure>` stand for the complete [success](#target-success-dice-pool) and [failure](#target-failure-dice-pool) conditions defined on this page. A target block must start with a success condition, followed by zero or more success or failure conditions.

::: tip Keep target conditions together
Write all success and failure conditions together, without other modifiers between them:

```javascript
4d6<=5=3:2k1 // Valid: keep the highest die, then score it
4d6<=5k1=3:2 // Invalid: keep separates the target conditions
```

Other modifiers can appear before or after the complete target block, subject to the compare-point ambiguity below. Their execution order stays the same.
:::

::: warning Counting “not equal to”
Use `<>` to count results that are not equal to a number.

Immediately after dice notation, `!=` is interpreted as [Explode](explode.md) with an equality condition:

```javascript
2d6!=4 // Explode on rolls equal to 4
2d6<>4 // Count rolls not equal to 4 as successes
```

See [Not equal to](index.md#not-equal-to).
:::

::: warning Combining target conditions with other modifiers
A target condition placed directly after a modifier with an optional compare point can become that modifier's condition instead.

For example, this sets the condition for [Explode](explode.md) rather than counting successes:

```javascript
2d6!>3 // Explode on results greater than 3; does not count successes
```

Place the target condition first to avoid this ambiguity:

```javascript
2d6>3!   // Explode on 6; count results greater than 3 as successes
2d6>3!<4 // Explode on results less than 4; count results greater than 3 as successes
```

This changes how the notation is interpreted, not the execution order. Explode still runs before Target Success.
:::

## Target failure / Dice pool

**Notation:** :modifier-notation target-failure:

**[Order](index.md#modifier-execution-order):** :modifier-order target:

**Group support:** [Yes](../roll-groups.md#target-failure-dice-pool)

Subtract failures when counting successes.

Start with a [target success condition](#target-success-dice-pool), then add `f` followed by a [compare point](index.md#compare-points). Keep all target conditions together:

```javascript
4d6>4f<3 // Results greater than 4 are successes; results less than 3 are failures
```

Each success contributes `1`, each failure contributes `-1`, and results matching neither condition contribute `0`.

Failures are marked with `_`:

```javascript
4d6>4f<3: [2_, 5*, 4, 5*] = 1
```

Here, two successes and one failure give a total of `1`.

The total can be negative if failures outweigh successes. If a result matches more than one condition, the last matching condition wins, including between successes and failures.

### Weighted failures <Badge text="New in v6" vertical="middle"/>

Add `:amount` to a failure condition to subtract more than one success. As with [weighted successes](#weighted-successes), the amount must be a positive safe integer, and defaults to `1`.

```javascript
4d10>=8=10:2f=1:3: [10**, 8*, 1___, 4] = 0
```

Here, `10` contributes `2`, `8` contributes `1`, `1` contributes `-3`, and `4` contributes `0`. The default text presenter repeats `_` for up to ten failures; larger amounts use `_:<amount>`. For example, `1_:100` contributes `-100`.

You can combine several success and failure conditions. Written order decides the outcome when they overlap:

```javascript
4d6>=4f=6:2     // 4 and 5 contribute 1; 6 contributes -2
4d6>=4f=6:2=6:3 // The final condition makes 6 contribute 3 instead
```

The `**` and `__` markers mean two target successes or failures. [Critical Success](critical.md#critical-success) and [Critical Failure](critical.md#critical-failure) are separate display flags, shown as `cs` and `cf`; they do not change the score.

::: roller 4d6>4f<3 :::

### Matching failures <Badge text="New in v6" vertical="middle"/>

Add `#size` or bare `#` to a failure condition to subtract points for results in matching sets. The same [matching and precedence rules](#matching-successes) apply to successes and failures. Each member subtracts one point by default, or the specified `:amount` before the matching suffix.

```javascript
4d6>=4f=1:2#2: [1__, 5*, 1__, 4*] = -2
```

The two `1`s subtract two points each, and the `5` and `4` contribute one success each. With a single `1`, the failure condition would leave it unscored.

```javascript
5d6>=4f=1:2#: [1__, 5*, 1__, 4*, 1__] = -4
```

With bare `#`, the three `1`s form one set and subtract two points each.
