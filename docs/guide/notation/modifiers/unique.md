# Unique

**Notation:** :modifier-notation unique:

**[Order](index.md#modifier-execution-order):** :modifier-order unique:

**Group support:** No

Re-roll duplicate results within a set of dice. To replace every member of a pair or larger set together, use [matching-set re-rolls](re-roll.md#matching-set-re-rolls).

Results are checked in order. The first result is kept, and each later result is compared with those already kept. A duplicate is re-rolled until it has a different value:

```javascript
2d10u // Re-roll duplicates until the results are unique
```

Use `uo` to re-roll each duplicate only once:

```javascript
2d10uo // Re-roll duplicates once, even if the replacement is still a duplicate
```

Use a [compare point](index.md#compare-points) to restrict which duplicates are re-rolled:

```javascript
4d6u=5   // Re-roll duplicates equal to 5
3d8uo>6  // Re-roll duplicates greater than 6 once
10d4u<=2 // Re-roll duplicates less than or equal to 2
```

Only duplicates matching the condition are re-rolled. Other duplicates can remain, including when a replacement result falls outside the condition.

::: roller 5d6u :::

## Limiting unique retries <Badge text="New in v6" vertical="middle"/>

Put a limit after `u` and before any compare point:

```javascript
4d6u3   // Retry each duplicate up to three times
4d6u3=5 // Retry only duplicate 5s, up to three times each
```

The first result is kept. Each later result has its own retry limit, excluding its initial roll. Retrying stops earlier when the value is no longer a matching duplicate. At the limit, the last value is kept even if it is still a duplicate.

`u1` behaves like `uo`, but keeps the `u` output marker rather than `uo`. Use either the once alias or a numeric limit: `uo1` is invalid. Unlike Explode and Re-roll, Unique does not accept `:amount`.

Limits must be positive safe integers without leading zeros, and [safety limits](index.md#repeating-modifier-limits) still apply.

::: roller 5d6u3 :::

::: tip Unique results are not guaranteed
Some expressions cannot produce entirely unique results. For example, `5d3u` requests five unique results from only three possible values. A retry limit or the shared generated-roll limit can also leave duplicates in the results.
:::
