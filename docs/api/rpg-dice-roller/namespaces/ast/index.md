---
sidebarDepth: 0
---

[@dice-roller/rpg-dice-roller](../../../index.md) / ast

# ast

Expression tree nodes and notation helpers for inspecting or constructing rolls.

## Interfaces

| Interface | Description |
| ------ | ------ |
| [BinaryNode](interfaces/BinaryNode.md) | A binary maths operation, e.g. `2d6 + 3`. |
| [ComparePoint](interfaces/ComparePoint.md) | A comparison against a value, e.g. the `>=8` in `8d10>=8`. |
| [ComputedDropNode](interfaces/ComputedDropNode.md) | A drop quantity preserved as an unevaluated parenthesised expression. |
| [ComputedKeepNode](interfaces/ComputedKeepNode.md) | A keep quantity preserved as an unevaluated parenthesised expression. |
| [ConditionalNode](interfaces/ConditionalNode.md) | A conditional expression; `null` preserves the omitted true-branch shorthand. |
| [CriticalFailureNode](interfaces/CriticalFailureNode.md) | `cf[comparePoint][#size]` or `cf[comparePoint]#`, defaulting to the resolved die's minimum. |
| [CriticalSuccessNode](interfaces/CriticalSuccessNode.md) | `cs[comparePoint][#size]` or `cs[comparePoint]#`, defaulting to the resolved die's maximum. |
| [DescriptionNode](interfaces/DescriptionNode.md) | A roll description. |
| [DieNode](interfaces/DieNode.md) | The die of a pool: a reference to a die factory in the `DieRegistry`, and its arguments. |
| [DropNode](interfaces/DropNode.md) | `d`, `dh`, `dl`. |
| [ExplodeMatchingBatchNode](interfaces/ExplodeMatchingBatchNode.md) | `!m[limit][comparePoint][f failureComparePoint]` |
| [ExplodeNode](interfaces/ExplodeNode.md) | `!`, `!!` (compound), `!p` (penetrate), `!!p`, each with an optional matching suffix. |
| [FunctionNode](interfaces/FunctionNode.md) | A maths function call, e.g. `floor(2d6 / 2)`. |
| [GroupNode](interfaces/GroupNode.md) | A roll group, e.g. `{4d6+2d8, 3d20}k1`. |
| [KeepNode](interfaces/KeepNode.md) | `k`, `kh`, `kl`. |
| [MapNode](interfaces/MapNode.md) | `map(expression)`. |
| [MaxNode](interfaces/MaxNode.md) | `max5`. |
| [MinNode](interfaces/MinNode.md) | `min2`. |
| [ModifiableOptions](interfaces/ModifiableOptions.md) | Options shared by pools and groups. |
| [NumberNode](interfaces/NumberNode.md) | A literal number, e.g. `4` or `-2.5`. |
| [ParenNode](interfaces/ParenNode.md) | A parenthesised expression, e.g. `(2+3)`. Kept so the notation round-trips. |
| [PoolNode](interfaces/PoolNode.md) | A pool of dice, e.g. `4d6kh3`. |
| [ReferenceNode](interfaces/ReferenceNode.md) | A reference to a caller data path or an externally supplied system binding. |
| [ReRollNode](interfaces/ReRollNode.md) | `r`, `ro` and numeric re-roll limits. |
| [SortNode](interfaces/SortNode.md) | `s`, `sa`, `sd`. |
| [TargetNode](interfaces/TargetNode.md) | Counts successes and failures. Later rules claim available items before earlier rules. |
| [TargetRule](interfaces/TargetRule.md) | A target rule that can apply to individual items or complete sets of equal-valued items. |
| [UnaryNode](interfaces/UnaryNode.md) | A unary minus, e.g. `-2`. |
| [UniqueNode](interfaces/UniqueNode.md) | `u`, `uo` and numeric uniqueness limits. |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [BinaryOperator](type-aliases/BinaryOperator.md) | A supported binary operator. |
| [BuiltInDieName](type-aliases/BuiltInDieName.md) | A built-in die factory name; registries can also contain custom names. |
| [DescriptionStyle](type-aliases/DescriptionStyle.md) | - `inline`: `// text` or `# text` - `block`: `/* text */` or `[text]` |
| [DieInput](type-aliases/DieInput.md) | The die of a pool: a number of sides or an expression (a `standard` die, e.g. `6` or `paren(binary("+", 2, 3))`), or a `DieNode` from `die()`. |
| [ExpressionInput](type-aliases/ExpressionInput.md) | A number or an expression node. |
| [ExpressionNodeType](type-aliases/ExpressionNodeType.md) | The `type` of every expression node. |
| [MatchSize](type-aliases/MatchSize.md) | A safe integer of at least 2 creates complete sets of that size (`#2`, `#3`, etc.). `"any"` (bare `#`) groups all eligible occurrences of each value into one set when at least two occur. Omitting the size applies the modifier to individual items. |
| [MathFunctionName](type-aliases/MathFunctionName.md) | A supported maths function name. |
| [ModifierName](type-aliases/ModifierName.md) | The `name` of every modifier node. |
| [ModifierNode](type-aliases/ModifierNode.md) | A modifier selected by `name`; an omitted compare point uses the registered handler's default. |
| [ModifierNodeOf](type-aliases/ModifierNodeOf.md) | The modifier node with the given name. |
| [PoolEnd](type-aliases/PoolEnd.md) | Which end of the sorted rolls to keep / drop: `h`ighest or `l`owest. |
| [ReferenceNamespace](type-aliases/ReferenceNamespace.md) | The namespace used to resolve a reference. |
| [SortDirection](type-aliases/SortDirection.md) | `a`scending or `d`escending. |

## Variables

| Variable | Description |
| ------ | ------ |
| [BINARY\_OPERATORS](variables/BINARY_OPERATORS.md) | The binary maths operators. `**` is parsed as `^`. |
| [BUILT\_IN\_DIE\_NAMES](variables/BUILT_IN_DIE_NAMES.md) | The names of the built-in die factories in the `DieRegistry`. |
| [COMPARE\_OPERATORS](variables/COMPARE_OPERATORS.md) | Operators accepted by compare points; `!=` and `<>` both mean not equal. |
| [MATH\_FUNCTION\_NAMES](variables/MATH_FUNCTION_NAMES.md) | The supported maths functions. |

## Functions

| Function | Description |
| ------ | ------ |
| [binary](functions/binary.md) | A binary operation, e.g. `binary("+", pool(2, 6), 3)` for `2d6+3`. |
| [compare](functions/compare.md) | A compare point, e.g. `compare(">=", 8)`. |
| [comparison](functions/comparison.md) | A numeric comparison, e.g. `comparison(">=", pool(2, 6), 8)`. |
| [conditional](functions/conditional.md) | A conditional expression, using `null` for the shorthand's omitted true branch. |
| [conditionReference](functions/conditionReference.md) | A convenience builder for the system binding `condition`. |
| [criticalFailure](functions/criticalFailure.md) | Builds a critical failure modifier with a compare point that defaults to the die's minimum. An optional `matchSize` restricts the flag to equal-valued included dice in complete sets, with `"any"` (bare `#`) grouping all occurrences when at least two match. |
| [criticalSuccess](functions/criticalSuccess.md) | Builds a critical success modifier with a compare point that defaults to the die's maximum. An optional `matchSize` restricts the flag to equal-valued included dice in complete sets, with `"any"` (bare `#`) grouping all occurrences when at least two match. |
| [die](functions/die.md) | A reference to a die factory, e.g. `die("percentile")` for `d%`, or `die("range", -2, 3)`. Register custom names in the die registry used by the evaluator before rolling. Registration is not checked here; valid literal `range` and `face` dice use brace notation, while custom names and unsupported arguments have display-only notation. |
| [drop](functions/drop.md) | Drop `qty` highest (`h`) or lowest (`l`) items; quantity defaults to 1. |
| [explode](functions/explode.md) | Explodes rolls meeting the compare point, which defaults to the die's maximum. Use `matchSize` to require complete equal-valued sets within each generation. A positive safe-integer `limit` bounds additional generations per initial die, or across the pool with matching, and is capped by the context's `maxIterations`. The positive safe-integer `amount` defaults to one child per triggering die. |
| [explodeMatchingBatch](functions/explodeMatchingBatch.md) | Explodes complete pool batches whose dice all match; an optional failure comparison stops `!m`. |
| [fn](functions/fn.md) | A maths function call, e.g. `fn("floor", binary("/", pool(2, 6), 2))`. Arity is checked at evaluation. |
| [group](functions/group.md) | A roll group, e.g. `group([pool(4, 6), pool(2, 8)])` for `{4d6, 2d8}`. |
| [keep](functions/keep.md) | Keep `qty` highest (`h`) or lowest (`l`) items; quantity defaults to 1. |
| [map](functions/map.md) | Map each die or group member through an expression. |
| [max](functions/max.md) | Cap die values at `value` with the built-in handler. |
| [min](functions/min.md) | Raise die values to at least `value` with the built-in handler. |
| [negate](functions/negate.md) | A unary minus. |
| [nodeToNotation](functions/nodeToNotation.md) | Converts an expression to canonical notation, e.g. a pool to `4d6kh3`. |
| [num](functions/num.md) | A literal number. |
| [paren](functions/paren.md) | A parenthesised expression. |
| [pool](functions/pool.md) | A pool of dice, e.g. `pool(4, 6)` for `4d6`, or `pool(2, die("fib"))`. |
| [reference](functions/reference.md) | A caller-data or system reference, e.g. `reference("data", "character", "level")`. |
| [reRoll](functions/reRoll.md) | Re-roll matching dice. `once` is the `ro` alias; numeric `limit: 1` has the same budget but retains `r1` notation. Limits count generations per die unless matching is enabled. `amount` is the positive safe-integer number of replacement dice generated per match and defaults to 1. Set `matchSize` to a number for complete sets or `"any"` for all repeats of each eligible value. The compare point defaults to the die minimum. With matching, limits count shared replacement generations up to the context cap. Only new dice can match again, so duplicates can remain. Each child inherits its parent's matching memberships. |
| [sort](functions/sort.md) | Sort ascending (`a`, the default) or descending (`d`). |
| [target](functions/target.md) | Builds a target block beginning with a success rule. Later rules claim items first. Amounts are positive safe integers per claimed item and default to 1. For example, a rule with `amount: 2, matchSize: 2` scores two per item in a complete pair of included items. In `5d10>=6=10:2#=10:3#3`, the last rule claims complete triples first. If all five dice roll 10, the two remaining dice form one set under the bare `#` rule. |
| [unique](functions/unique.md) | Re-roll duplicate dice. `once` is the `uo` alias; numeric `limit: 1` has the same budget but retains `u1` notation. Limits count additional rolls per die and cannot exceed the context cap. |

## References

### CompareOperator

Re-exports [CompareOperator](../../../type-aliases/CompareOperator.md)

***

### ComparisonNode

Re-exports [ComparisonNode](../../../interfaces/ComparisonNode.md)

***

### ExpressionNode

Re-exports [ExpressionNode](../../../type-aliases/ExpressionNode.md)
