# Sort

**Notation:** :modifier-notation sort:

**[Order](index.md#modifier-execution-order):** :modifier-order sort:

**Group support:** [Yes](../roll-groups.md#sort)

Display results in numerical order.

Use `sa` for ascending order or `sd` for descending order. The shorthand `s` defaults to ascending:

```javascript
4d6: [4, 3, 5, 1]   // Original order
4d6s: [1, 3, 4, 5]  // Ascending
4d6sa: [1, 3, 4, 5] // Ascending
4d6sd: [5, 4, 3, 1] // Descending
```

Sorting does not change the total. It runs after the other modifiers by default, and includes results excluded by [Keep](keep-drop.md#keep) or [Drop](keep-drop.md#drop) in the sorted output.

::: roller 4d6sd :::
