[@dice-roller/rpg-dice-roller](../../../../index.md) / [ast](../index.md) / keep

# Function: keep()

## Call Signature

> **keep**(`end`, `qty?`): [`KeepNode`](../interfaces/KeepNode.md)

Defined in: [src/ast/builders.ts:379](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L379)

Keep `qty` highest (`h`) or lowest (`l`) items; quantity defaults to 1.

### Parameters

#### end

[`PoolEnd`](../type-aliases/PoolEnd.md)

#### qty?

`number`

### Returns

[`KeepNode`](../interfaces/KeepNode.md)

## Call Signature

> **keep**(`end`, `qty`): [`ComputedKeepNode`](../interfaces/ComputedKeepNode.md)

Defined in: [src/ast/builders.ts:380](https://github.com/dice-roller/rpg-dice-roller/blob/next/src/ast/builders.ts#L380)

Keep `qty` highest (`h`) or lowest (`l`) items; quantity defaults to 1.

### Parameters

#### end

[`PoolEnd`](../type-aliases/PoolEnd.md)

#### qty

[`ExpressionNode`](../../../../type-aliases/ExpressionNode.md)

### Returns

[`ComputedKeepNode`](../interfaces/ComputedKeepNode.md)
