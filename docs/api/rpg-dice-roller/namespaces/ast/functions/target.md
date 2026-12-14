[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / target

# Function: target()

## Call Signature

> **target**(`rules`): [`TargetNode`](../interfaces/TargetNode.md)

Defined in: [src/ast/builders.ts:324](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L324)

Builds a target block beginning with a success rule. Later rules claim items first.
Amounts are positive safe integers per claimed item and default to 1. For example, a rule with
`amount: 2, matchSize: 2` scores two per item in a complete pair of included items.
In `5d10>=6=10:2#=10:3#3`, the last rule claims complete triples first.
If all five dice roll 10, the two remaining dice form one set under the bare `#` rule.

### Parameters

#### rules

readonly [`TargetRule`](../interfaces/TargetRule.md)[]

### Returns

[`TargetNode`](../interfaces/TargetNode.md)

## Call Signature

> **target**(`success`, `failure?`): [`TargetNode`](../interfaces/TargetNode.md)

Defined in: [src/ast/builders.ts:326](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L326)

Count successes and optional failures using unweighted compare points.

### Parameters

#### success

[`ComparePoint`](../interfaces/ComparePoint.md)

#### failure?

[`ComparePoint`](../interfaces/ComparePoint.md)

### Returns

[`TargetNode`](../interfaces/TargetNode.md)
