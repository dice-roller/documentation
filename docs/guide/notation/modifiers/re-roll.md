# Re-roll

**Notation:** :modifier-notation re-roll:

**[Order](index.md#modifier-execution-order):** :modifier-order re-roll:

**Group support:** No

Replace results that match a condition by rolling those dice again.

By default, a die is re-rolled when it rolls its lowest possible value. Use `r` to keep re-rolling until the result no longer matches:

```javascript
d6r // Re-roll any 1s, repeating if another 1 is rolled
```

Unlike [Explode](explode.md), re-rolling replaces the previous result rather than adding another result to the total.

Use `ro` to re-roll each matching die only once:

```javascript
d6ro // Re-roll a 1 once, keeping the replacement even if it is also 1
```

Use a [compare point](index.md#compare-points) to change which values are re-rolled:

```javascript
2d6r=5   // Re-roll results equal to 5 until they no longer match
2d6ro>4  // Re-roll results greater than 4 once
4d10r<=3 // Re-roll results less than or equal to 3 until they no longer match
```

::: roller 4d10r<=3 :::

## Limiting re-rolls <Badge text="New in v6" vertical="middle"/>

Put the limit after `r` and before any compare point:

```javascript
d6r3<=2 // Re-roll a 1 or 2, up to three times per original die
```

The initial roll does not count towards the limit. Re-rolling stops when the result no longer matches or the limit is reached. The final replacement is kept even if it still matches:

```javascript
d6r2: [1r] = 1
```

This could start with a `1`, replace it with another `1`, and then replace that with a final `1`.

`r1` behaves like `ro`, but keeps the `r` output marker rather than `ro`. Use either the once alias or a numeric limit, not both: `ro1` is invalid. Limits must be positive safe integers without leading zeros, and [safety limits](index.md#repeating-modifier-limits) still apply.

::: roller 4d6r3<=2 :::

## Multiple replacements <Badge text="New in v6" vertical="middle"/>

Add `:amount` to replace a matching result with several new dice. Replaced results do not remain as active dice or contribute to the total:

```javascript
d8ro:2=8: [6ro, 3ro] = 9
```

Here, an initial `8` is replaced by `6` and `3`. The pool grows from one active result to two. Because `ro` allows only one replacement generation, neither replacement is re-rolled again.

The amount defaults to `1` and must be a positive safe integer without leading zeros. Combine it with a numeric limit using **modifier, limit, amount, compare point**:

```javascript
d6r2:3<=2 // Replace each 1 or 2 with three dice, for up to two generations
```

Each replacement inherits the remaining generation limit. All initial dice are rolled first, then replacements are generated one branch at a time, in the same order as [multiple dice per explosion](explode.md#multiple-dice-per-explosion).

::: roller 2d8ro:2=8 :::
