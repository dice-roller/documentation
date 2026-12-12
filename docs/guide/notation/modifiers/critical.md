---
outline: [2, 3]
---

# Critical success / failure

## Critical success

**Notation:** :modifier-notation critical-success:

**[Order](index.md#modifier-execution-order):** :modifier-order critical-success:

**Group support:** No

Mark results as critical successes. By default, this marks rolls equal to the die's highest possible value:

```javascript
2d20cs: [4, 20cs] = 24
```

Critical successes are marked with `cs`.

Use a [compare point](index.md#compare-points) to choose a different value or range:

```javascript
4d10cs>7 // Mark results greater than 7 as critical successes
5d3cs=2  // Mark results equal to 2 as critical successes
```

::: tip Display only
Critical Success does not change result values or how they contribute to the total. To count successful results, use [Target Success](target.md#target-success-dice-pool).
:::

::: roller 5d20cs>=16 :::

### Matching critical successes <Badge text="New in v6" vertical="middle"/>

Add `#size` after `cs` or its compare point to flag only dice in complete matching sets. The size must be a safe integer of at least `2`. With no compare point, the die's highest possible value still applies.

```javascript
4d10cs#2: [10cs, 7, 10cs, 10] = 37
```

The first two `10`s form a pair. The last `10` is left over. An explicit compare point can allow more than one face value to form sets, as in `6d10cs>=8#3` for triples of `8`s, `9`s or `10`s. Each triple consists of a single face value.

Use bare `#` to flag every occurrence of each eligible value that appears at least twice. With the same rolls, `4d10cs#` flags all three `10`s and leaves the total at `37`.

Both critical modifiers form sets from the dice's current values in result order. Only dice still included in the total are eligible, so [Keep](keep-drop.md#keep) and [Drop](keep-drop.md#drop) can leave too few dice to complete a set. Each modifier forms its own sets. A die can belong to a Target set and a critical set at the same time.

A matching suffix ends the critical modifier. In `6d10cs#>=8`, `cs#` flags repeated `10`s and `>=8` scores each die of `8` or higher as a success. A compare point before the suffix belongs to the critical modifier, as in `6d10cs>=8#`.

The first two `10`s in this example each score two successes and receive a critical flag. The last `10` scores one success.

```javascript
6d10>=6=10:2#2cs=10#2: [10**cs, 7*, 10**cs, 3, 10*, 2] = 6
```

::: roller 6d10>=6=10:2#2cs=10#2 :::

## Critical failure

**Notation:** :modifier-notation critical-failure:

**[Order](index.md#modifier-execution-order):** :modifier-order critical-failure:

**Group support:** No

Mark results as critical failures. By default, this marks rolls equal to the die's lowest possible value:

```javascript
2d20cf: [4, 1cf] = 5
```

Critical failures are marked with `cf`.

Use a [compare point](index.md#compare-points) to choose a different value or range:

```javascript
4d10cf<3 // Mark results less than 3 as critical failures
6d4cf=2  // Mark results equal to 2 as critical failures
```

::: tip Display only
Critical Failure does not change result values or how they contribute to the total. To subtract failures from a success count, use [Target Failure](target.md#target-failure-dice-pool).
:::

::: roller 5d20cf<=6 :::

### Matching critical failures <Badge text="New in v6" vertical="middle"/>

Add `#size` or bare `#` after `cf` or its compare point, following the same [matching rules](#matching-critical-successes) as Critical Success. With no compare point, the die's lowest possible value still applies.

```javascript
4d10cf#2: [1cf, 7, 1cf, 1] = 10
4d10cf#:  [1cf, 7, 1cf, 1cf] = 10
```

Use an explicit compare point to allow other faces. For example, `6d10cf<=2#3` flags each complete triple of `1`s or `2`s as critical failures.

::: roller 6d{1,7,10}cs#2cf#2 :::
