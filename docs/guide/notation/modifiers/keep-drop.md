---
outline: [2, 3]
---

# Keep / Drop

## Keep

**Notation:** :modifier-notation keep:

**[Order](index.md#modifier-execution-order):** :modifier-order keep:

**Group support:** [Yes](../roll-groups.md#keep)

Keep only the specified number of highest or lowest results. All other results are excluded from the total.

Use `kh` to keep the highest results or `kl` to keep the lowest. The shorthand `k` defaults to highest:

```javascript
4d10kh2 // Keep the highest two results
4d10k2  // Equivalent to 4d10kh2
4d10kl1 // Keep the lowest result
```

Excluded results remain visible and are marked with `d`:

```javascript
6d8k3: [3d, 6, 7, 2d, 5, 4d] = 18
```

This is the opposite of the [Drop modifier](#drop).

::: roller 6d8k3 :::

::: warning Using Keep and Drop together
Keep and [Drop](#drop) both select from the entire set of results, including results already excluded by another modifier. Drop does not select only from the results left by Keep.

For example, this excludes every result:

```javascript
3d10k1dh1: [7d, 1d, 2d] = 0
```

Keep excludes `1` and `2`, leaving `7`. Drop then excludes the highest result, `7`.

In this example, both modifiers exclude the lowest result, so only the highest remains:

```javascript
3d10k1d1: [6d, 1d, 9] = 9
```

Keep excludes `6` and `1`. Drop selects `1`, which is already excluded.
:::

### Calculated keep count <Badge text="New in v6" vertical="middle"/>

Put an expression in parentheses after the Keep modifier to calculate how many results to keep. The expression can include [maths](../maths.md), dice rolls, [roll groups](../roll-groups.md) and [variables](../variables.md).

```javascript
// Keep the highest four results
6d10kh(2+2)

// Roll a d4 to decide how many of the highest results to keep
6d10kh(d4)

// Keep the highest three results if $bonus is 3
6d10kh($bonus)
```

The count is evaluated once, when the modifier runs. Dice rolled to work out the count stay outside the selection and do not contribute directly to the total. The count must be a non-negative safe integer. A count of zero is valid, so `kh(0)` keeps no results.

::: roller 6d10kh(2+2) :::

## Drop

**Notation:** :modifier-notation drop:

**[Order](index.md#modifier-execution-order):** :modifier-order drop:

**Group support:** [Yes](../roll-groups.md#drop)

Exclude the specified number of highest or lowest results from the total.

Use `dh` to drop the highest results or `dl` to drop the lowest. The shorthand `d` defaults to lowest:

```javascript
4d10dl2 // Drop the lowest two results
4d10d2  // Equivalent to 4d10dl2
4d10dh1 // Drop the highest result
```

Dropped results remain visible and are marked with `d`:

```javascript
6d8dh3: [3, 6d, 7d, 2, 5d, 4] = 9
```

You can combine Drop Highest and Drop Lowest:

```javascript
// Drop the highest and lowest results
4d10dh1dl1: [5, 3d, 7, 8d] = 12
```

This is the opposite of the [Keep modifier](#keep).

::: roller 4d10dh1dl1 :::

::: tip Using Keep and Drop together
Both modifiers consider the entire set of results, including results already dropped. See the [Keep section](#keep) for examples.
:::

### Calculated drop count <Badge text="New in v6" vertical="middle"/>

Put an expression in parentheses after the Drop modifier to calculate how many results to drop.

```javascript
// Roll a d3 to decide how many of the lowest results to drop
6d6dl(d3)

// Drop the highest two results
6d6dh(3-1)

// Drop the lowest one or two results, capping the d6 roll at two
6d6dl(min(d6,2))
```

If the d3 rolls `2`, the modifier drops the two lowest d6 results. The d3 only determines the count. The [same rules as Keep](#calculated-keep-count) apply to the expression, and `dl(0)` drops no results.

::: roller 6d6dl(d3) :::
