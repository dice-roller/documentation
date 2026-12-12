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

Without a matching suffix, each replacement inherits the remaining generation limit. All initial dice are rolled first, then replacements are generated one branch at a time, in the same order as [multiple dice per explosion](explode.md#multiple-dice-per-explosion).

::: roller 2d8ro:2=8 :::

## Matching-set re-rolls

Add `#size` or bare `#` after the optional compare point to re-roll sets of equal faces. Only included dice that meet the condition can match. **The default is still the lowest face**, so `6d6r#` only re-rolls ones. Use `6d6r>=1#` to include every face of a standard d6.

| Notation | Behaviour |
| --- | --- |
| `6d6r#2` | Re-roll complete pairs of ones. A third one stays put. |
| `6d6r>=4#3` | Re-roll complete triples of fours, fives or sixes. |
| `6d6ro>=1#` | Re-roll every die showing a repeated face once. |
| `6d6r2:3>=4#` | Draw three replacements per matching die for up to two generations. |

A fixed size must be a safe integer of at least `2`. Sets never overlap. With five ones, `#2` selects two pairs and leaves one die alone. Bare `#` selects all five as one set. Each eligible face needs at least two occurrences to form a set.

::: roller 6d6r2>=1# :::

### Which dice can match again?

The first generation includes results from earlier modifiers, including extra dice from [Explode](explode.md). After that, only the replacements drawn in the same generation can match each other.

For example, start `6d6r>=1#` with `[1, 2, 1, 3, 2, 4]`.

1. The ones draw `[5, 6]` and the twos draw `[3, 5]`. The original three and four stay in place.
2. The next generation is `[5, 6, 3, 5]`. The two fives match even though they came from different sets. They draw `[2, 4]`.
3. The two new dice differ, so rolling stops.

```javascript
6d6r>=1#: [2r, 3r, 6r, 3, 4r, 4] = 22
```

**Duplicates can remain.** The final threes and fours each come from different generations. Use [Unique](unique.md) to check later dice against earlier results instead.

Sets draw in order of their first member, then in member order. Each die draws all its children together. The final results follow the original dice in order, with each child's descendants before the next sibling.

### Amounts and limits

The amount applies to each die. In `4d6ro:2#2`, starting with `[1, 3, 1, 2]`, the first one draws `[4, 5]` and the second draws `[2, 6]`. Both ones leave the pool.

```javascript
4d6ro:2#2: [4ro, 5ro, 3, 2ro, 6ro, 2] = 22
```

::: roller 6d6ro:2#2 :::

Each replacement inherits its parent's [matching memberships](../../usage/working-with-results.md#matching-set-memberships). You can [highlight these sets in the SVG presenter](../../customisation/presenters/svg.md#matching-set-highlights). A single replacement keeps its parent's initial value. With several replacements, each child starts with its own rolled value.

`ro` allows one replacement generation and `r2` allows two. All sets in one generation share that iteration. The initial roll does not count towards the limit. Without an explicit limit, `r` uses the configured [iteration limit](index.md#repeating-modifier-limits). If a whole set cannot fit in the remaining draw budget, it stays unchanged. A smaller set later in the same generation may still fit.

A comparison after the suffix starts a [target](target.md). For example, `6d6r#2>=4` re-rolls pairs of ones, then counts results of four or more.
