---
outline: [2, 3]
---

# Min / Max

## Min

**Notation:** :modifier-notation min:

**[Order](index.md#modifier-execution-order):** :modifier-order min:

**Group support:** No

Set a minimum value for each die result. Any result below the specified value is raised to that value; other results are unchanged.

For example, `4d6min3` treats any rolls of `1` or `2` as `3`:

```javascript
// Without the modifier
4d6: [1, 4, 3, 2] = 10

// The same rolls with a minimum value of 3
4d6min3: [3^, 4, 3, 3^] = 13
```

Changed results are marked with `^`.

The minimum can be negative or fractional. For example, `dFmin-0.5` raises a roll of `-1` to `-0.5`.

This is the opposite of the [Max modifier](#max).

::: roller 4d6min3 :::

::: tip Setting a minimum for an expression
The Min modifier applies to individual dice, not to the total of an expression or roll group. To set a minimum for an expression, use the [`max()` mathematical function](../maths.md#other-functions), for example `max(d6-5,2)`.

To set a minimum for each sub-roll total in a group, use the [Map modifier](../roll-groups.md#map): `{d6,d8}map(max($value,3))`.
:::

::: tip Result probabilities
This changes the distribution of results rather than changing the die itself.

With `d6min3`, an original roll of `1`, `2` or `3` produces a result of `3`, giving it a `3 in 6` chance. Results of `4`, `5` and `6` each retain a `1 in 6` chance.
:::

## Max

**Notation:** :modifier-notation max:

**[Order](index.md#modifier-execution-order):** :modifier-order max:

**Group support:** No

Set a maximum value for each die result. Any result above the specified value is lowered to that value; other results are unchanged.

For example, `4d6max3` treats any rolls of `4`, `5` or `6` as `3`:

```javascript
// Without the modifier
4d6: [5, 4, 3, 2] = 14

// The same rolls with a maximum value of 3
4d6max3: [3v, 3v, 3, 2] = 11
```

Changed results are marked with `v`.

The maximum can be negative or fractional. For example, `dFmax-0.5` lowers rolls of `0` and `1` to `-0.5`.

This is the opposite of the [Min modifier](#min).

::: roller 4d6max3 :::

::: tip Capping an expression
The Max modifier applies to individual dice, not to the total of an expression or roll group. To cap the total of an expression, use the [`min()` mathematical function](../maths.md#other-functions), for example `min(d100+20,100)`.

To cap each sub-roll total in a group, use the [Map modifier](../roll-groups.md#map): `{4d6+10,2d4,d20*2}map(min($value,10))`.
:::

::: tip Result probabilities
With `d6max3`, an original roll of `3`, `4`, `5` or `6` produces a result of `3`, giving it a `4 in 6` chance. Results of `1` and `2` each retain a `1 in 6` chance.
:::
