[@dice-roller/rpg-dice-roller](../../../../index.md) / [modifiers](../index.md) / findMatchingSets

# Function: findMatchingSets()

> **findMatchingSets**(`items`, `size`, `comparePoint?`): `number`[][]

Defined in: [src/modifiers/matching-sets.ts:32](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/modifiers/matching-sets.ts#L32)

Finds complete, non-overlapping sets of scored items with the same current `value`.
Only items with `useInTotal` set to `true` are eligible, regardless of their flags.
Items must meet the compare point when supplied and have strictly equal numeric
values within each set. Positive and negative zero are equivalent, and `NaN`
cannot form a set. The input array and its items are left intact.

## Parameters

### items

readonly [`ScoredItem`](../../results/interfaces/ScoredItem.md)[]

The scored items to search, such as die results or group members.

### size

[`MatchSize`](../../ast/type-aliases/MatchSize.md)

A safe integer of at least 2 for fixed-size sets, or `"any"` for
one set per value with at least two eligible occurrences.

### comparePoint?

[`ComparePoint`](../../ast/interfaces/ComparePoint.md)

An optional filter applied to each included item's current value.

## Returns

`number`[][]

Complete sets of zero-based indexes into `items`. Each set contains its
indexes in input order, and sets are ordered by their first index. Any remaining
items that cannot fill a set are omitted. Returns an empty array if no sets are complete.

## Throws

If `size` is invalid or a comparison uses an unknown operator.

## Example

```ts
import { modifiers, results } from "@dice-roller/rpg-dice-roller";

const items = [10, 3, 10, 7, 3, 10, 10, 5].map(results.createDieResult);
modifiers.findMatchingSets(items, 2); // [[0, 2], [1, 4], [5, 6]]
modifiers.findMatchingSets(items, 2, { operator: "=", value: 10 }); // [[0, 2], [5, 6]]
modifiers.findMatchingSets(items, "any"); // [[0, 2, 5, 6], [1, 4]]
```
