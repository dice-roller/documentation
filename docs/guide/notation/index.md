# What is dice notation?

Dice notation is a compact way to describe a dice roll. It tells the library which dice to roll, how to modify their results, and how to calculate the total.

For example, `2d6+3` means “roll two six-sided dice, add their results together, then add 3”.

RPG Dice Roller uses familiar [dice notation](https://en.wikipedia.org/wiki/Dice_notation), extended with modifiers, roll groups and mathematical expressions to support more complex game mechanics.

## Reading a notation

A basic dice notation consists of a quantity, the letter `d`, and the number of sides:

```javascript
2d6
```

Here, `2` is the number of dice to roll and `6` is the number of sides on each die. If you leave out the quantity, it defaults to one: `d6` is equivalent to `1d6`.

You can build on this by adding modifiers and maths. For example:

```javascript
4d6d1 + 5
```

This tells the library to:

1. Roll four six-sided dice.
2. Drop the lowest result.
3. Add the remaining results together, then add 5.

Try rolling it below. You can also edit the notation to experiment with different dice and values.

::: roller 4d6d1 + 5 :::

For more room to experiment, open the [dice playground](tools:playground) to try your own notation, combine modifiers and explore the results.

## Reading notation declarations

The `Notation:` labels in the dice and modifier references describe their syntax. They use these conventions to show which characters to enter and which parts can be omitted or replaced:

* `<name>` — Replace the placeholder with a value, without the angle brackets.
* `[x]` — An optional part. Nested brackets represent optional parts within optional parts.
* `x|y` — Alternatives; choose only one.
* `{x|y}` — A required choice.
* `[x|y]` — An optional choice.
* `...` — The preceding element or bracketed group can be repeated. A repeated optional group, such as `[,<value>]...`, can occur zero or more times.
* `"x"` — Literal characters that would otherwise have a special meaning in a declaration, such as `"{"`, `"}"` and `"..."`. Enter the characters inside the quotes, not the quotes themselves.
* All other characters are literal, including parentheses. Enter them exactly as shown.

For example, the [Keep modifier](modifiers/keep-drop.md#keep) has the following declaration:

**Notation:** :modifier-notation keep:

The `k` is required, `h` or `l` is optional, and you must supply either a count or an expression in parentheses. Valid examples include `k2`, `kh2`, `kl1` and `k(d4)`.

The placeholders used in notation labels include:

* `<number>` — A number, which may be negative or fractional where supported.
* `<count>` — A positive whole number written without leading zeros.
* `<sides>` — A positive whole number of die sides, written without leading zeros.
* `<start>`, `<end>`, `<step>` — The bounds and increment of a range die.
* `<value>` — A numeric face value.
* `<limit>` — A limit on repetitions or generations.
* `<amount>` — A number of extra or replacement dice, or the weight of a target condition.
* `<size>` — A matching-set size (a safe integer of at least 2).
* `<cp>` — A [compare point](modifiers/index.md#compare-points), such as `>=5`.
* `<expression>` — A valid dice notation expression.

See each dice type or modifier for its argument limits and defaults. Unquoted brackets, braces, pipes, angle brackets and repetition ellipses used as syntax markers are documentation conventions only. Quoted literal characters are part of the actual dice notation.

## Notation reference

The following pages explain the different parts of the notation and how to combine them:

* [Dice](dice.md) — Choose which dice to roll, including standard, percentile, Fudge, range and face dice.
* [Modifiers](modifiers/index.md) — Change how rolls behave, with rules such as exploding, re-rolling, and keeping or dropping results.
* [Roll groups](roll-groups.md) — Combine roll expressions into a group and apply modifiers to the group.
* [Roll descriptions](roll-descriptions.md) — Add labels or descriptions to identify your rolls.
* [Maths](maths.md) — Combine dice rolls with arithmetic, parentheses and mathematical functions.
* [Comparisons and ternaries](comparisons-and-ternaries.md) — Compare expression results and use a condition to choose what to roll.
* [Variables](variables.md) — Use values supplied by your application or by the dice roller in a roll expression.
