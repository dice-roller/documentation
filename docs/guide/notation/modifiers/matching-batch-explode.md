# Matching-batch explode <Badge text="New in v6" vertical="middle"/>

**Notation:** :modifier-notation explode-matching-batch:

**[Order](index.md#modifier-execution-order):** :modifier-order explode-matching-batch:

**Group support:** No

Roll another batch of the same size when every die in the current batch has the same value. For example, `2d10!m` rolls another two `d10`s whenever a pair matches. A mixed batch ends the chain. Its dice are still included in the total.

The output marks each die in a batch that triggered another roll with `!m`:

```javascript
2d10!m: [4!m, 4!m, 6, 2] = 16
```

`!m` applies to dice pools and runs before [Explode](explode.md). The batch size comes from the number of results the modifier receives. Use [matching-set explosions](explode.md#matching-set-explosions) to explode eligible subsets of a pool.

::: roller 2d10!m :::

## Compare points

By default, any batch where all rolls share the same value, will explode. Use a [compare point](index.md#compare-points) to change which shared values explode.

```javascript
2d10!m>1  // Explode on shared values greater than 1
2d10!m=5  // Only explode on shared values of 5
2d10!m!=8 // Explode on shared values noe exqual to 8
```

A batch that fails this check, even if their values are shared, stops the chain and keeps its score.

::: roller 2d10!m>1 :::

## Limiting batch explosions

Put a number immediately after the modifier to limit how many times it can repeat for each batch. The initial roll does not count towards the limit:

```javascript
2d10!m1    // Explode batch at most once
2d10!m3>=4 // Explode batches where all values are 4 or greater, at most 3 times per batch.
```

Rolling stops earlier if not all dice in the batch share the same value, or match the condition. At teh limit, the last batch result is kept even if it still matches:

```javascript
2d10!m2 = [4!m, 4!m, 1!m, 1!m, 7, 7] = 24
```

Here, the limit prevents the final batch from exploding again.

Limits must be positive safe integers, written without leading zeros. [Safety limits](index.md#repeating-modifier-limits) still apply, including when you omit a numeric limit.

::: roller 2d10!m2 :::

## Batch failure

Add `f` followed by a compare point to set a failure condition, as in `2d10!mf=1`.

The failure check runs on every matching batch, including the initial batch and the last allowed batch. It takes precedence over the explosion compare point.

A failed batch stops the chain and sets the value of every die rolled by the pool so far to zero. Later modifiers such as [Target Success](target.md#target-success-dice-pool) can still score those dice using their rolled values.

With the same rolls, stopping on double ones and failing on double ones give different totals:

```javascript
// Stop on double ones and keep the score
2d10!m>1: [6!m, 6!m, 1, 1] = 14

// Fail on double ones and zero the score
2d10!m>1f=1: [6!m, 6!m, 1mf, 1mf] = 0
```

::: roller 2d10!m>1f=1 :::
