[@dice-roller/rpg-dice-roller](../index.md) / EncodedNumber

# Type Alias: EncodedNumber

> **EncodedNumber** = `number` \| \{ `$number`: [`NonFiniteNumber`](NonFiniteNumber.md); \}

Defined in: [src/serialization/formats.ts:87](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/serialization/formats.ts#L87)

A number in exported data: a finite number as it is, otherwise a tag, e.g.
`{ "$number": "Infinity" }`, so it survives JSON (which would turn it into `null`).
