---
sidebarDepth: 0
---

# Introduction

::: tip API
The technical API is for people wanting to delve a bit deeper into the parts that make up the library.

* Get set up quickly with the [setup guide](../guide/index.md).
* Roll some dice with [notations](../guide/notation/index.md).
:::

## Namespaces

| Namespace | Description |
| ------ | ------ |
| [ast](rpg-dice-roller/namespaces/ast/index.md) | Expression tree nodes and notation helpers for inspecting or constructing rolls. |
| [dice](rpg-dice-roller/namespaces/dice/index.md) | Die definitions, presets, and registries for extending dice notation. |
| [engines](rpg-dice-roller/namespaces/engines/index.md) | Random engines for controlling how dice are rolled. |
| [errors](rpg-dice-roller/namespaces/errors/index.md) | Error classes raised while parsing, evaluating, and importing rolls. |
| [modifiers](rpg-dice-roller/namespaces/modifiers/index.md) | Modifier definitions, handlers, and registries for extending roll behavior. |
| [presenters](rpg-dice-roller/namespaces/presenters/index.md) | Presenters that format evaluated rolls and their results. |
| [results](rpg-dice-roller/namespaces/results/index.md) | Result types and helpers for inspecting evaluated expressions. |

## Classes

| Class | Description |
| ------ | ------ |
| [EngineRegistry](classes/EngineRegistry.md) | Factories for built-in and custom random engines. |
| [Evaluator](classes/Evaluator.md) | Walks the AST and builds the result tree. |
| [Parser](classes/Parser.md) | Parses dice notation into the AST. |
| [Roll](classes/Roll.md) | One evaluated notation: the result tree and its totals. |
| [Roller](classes/Roller.md) | Rolls notation and keeps a history of the rolls. |
| [RollHistory](classes/RollHistory.md) | A log of rolls. |
| [RollSettings](classes/RollSettings.md) | Resolved `RollOptions`, with the services built from them. |

## Interfaces

| Interface | Description |
| ------ | ------ |
| [ComparisonNode](interfaces/ComparisonNode.md) | A numeric comparison, e.g. `2d6 >= 8`; its result is `1` or `0`. |
| [ComparisonResult](interfaces/ComparisonResult.md) | A numeric comparison and its evaluated operands. |
| [ConciseGroupResult](interfaces/ConciseGroupResult.md) | Overrides for a group's finished members, indexed by their position in the notation. |
| [ConciseRollData](interfaces/ConciseRollData.md) | Hand-written, evaluated results that can be expanded into a roll snapshot. |
| [DrawDieRequest](interfaces/DrawDieRequest.md) | A description of a die draw requested from an external source. |
| [EngineDefinition](interfaces/EngineDefinition.md) | A named engine, optionally initialized with a signed 32-bit seed. |
| [EvaluatorRegistries](interfaces/EvaluatorRegistries.md) | Registries used to resolve dice and modifier handlers during evaluation. |
| [HistoryData](interfaces/HistoryData.md) | A roll history. |
| [NumberGenerator](interfaces/NumberGenerator.md) | Generates numbers in a range from a `RandomEngine`. |
| [ParserOptions](interfaces/ParserOptions.md) | Options for parsing notation. |
| [Presenter](interfaces/Presenter.md) | Turns a roll, a roll history, or a result node into any output, e.g. text, HTML or Markdown. |
| [RandomEngine](interfaces/RandomEngine.md) | A source of uniformly distributed signed 32-bit integers. |
| [RollContext](interfaces/RollContext.md) | Everything that changes per roll but isn't part of the notation. |
| [RollData](interfaces/RollData.md) | A roll, with its result tree and totals. |
| [RollInputData](interfaces/RollInputData.md) | Caller-provided nested data accepted by a roll. |
| [RollLimits](interfaces/RollLimits.md) | Safety limits for a single roll. |
| [RollOptions](interfaces/RollOptions.md) | How notation is parsed, rolled and presented. Every option is optional. |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [AsyncRollOptions](type-aliases/AsyncRollOptions.md) | - |
| [CompareOperator](type-aliases/CompareOperator.md) | An operator accepted by a compare point. |
| [ConciseDieResult](type-aliases/ConciseDieResult.md) | A finished die result. A number sets all three values and includes the die in the total. Supply any recorded matching memberships alongside the other finished scoring fields. |
| [DieLike](type-aliases/DieLike.md) | A range or faces definition with optional behaviour overrides. |
| [DrawDieAsyncOptions](type-aliases/DrawDieAsyncOptions.md) | - |
| [DrawDieCallback](type-aliases/DrawDieCallback.md) | Supplies a face value for a requested die. |
| [DrawDieOptions](type-aliases/DrawDieOptions.md) | Configuration for using an external source to draw die faces. |
| [DrawDieSyncOptions](type-aliases/DrawDieSyncOptions.md) | - |
| [DrawMode](type-aliases/DrawMode.md) | Synchronous or asynchronous external dice-source mode. |
| [Encoded](type-aliases/Encoded.md) | The data with every number encoded as an `EncodedNumber`; `null` values stay `null`. |
| [EncodedExportData](type-aliases/EncodedExportData.md) | Anything that has been exported. |
| [EncodedHistoryData](type-aliases/EncodedHistoryData.md) | An exported roll history: JSON-safe, with non-finite numbers tagged. |
| [EncodedNumber](type-aliases/EncodedNumber.md) | A number in exported data: a finite number as it is, otherwise a tag, e.g. `{ "$number": "Infinity" }`, so it survives JSON (which would turn it into `null`). |
| [EncodedRollData](type-aliases/EncodedRollData.md) | An exported roll: JSON-safe, with non-finite numbers tagged. |
| [EngineFactory](type-aliases/EngineFactory.md) | Creates a fresh engine, optionally initialized with a signed 32-bit seed. |
| [EngineOption](type-aliases/EngineOption.md) | An engine selected by name, supplied as an instance, or defined with an optional seed. |
| [ExportFormat](type-aliases/ExportFormat.md) | A supported export format. |
| [ExpressionNode](type-aliases/ExpressionNode.md) | Any node that evaluates to a number. |
| [ExpressionResult](type-aliases/ExpressionResult.md) | A result for an expression node; individual dice and group members are nested within it. |
| [NonFiniteNumber](type-aliases/NonFiniteNumber.md) | The tag names used for non-finite numbers. |
| [Presentable](type-aliases/Presentable.md) | A roll, history, or evaluated expression result; an individual die result is not presentable. |
| [RollerOptions](type-aliases/RollerOptions.md) | Options shared by all rolls made or imported by a roller. |
| [RollMode](type-aliases/RollMode.md) | How dice are rolled. |
| [SyncRollOptions](type-aliases/SyncRollOptions.md) | - |
| [TaggedDieResult](type-aliases/TaggedDieResult.md) | A die result carrying an internal pool tag during flattened group modifier handling. |

## Variables

| Variable | Description |
| ------ | ------ |
| [EXPORT\_FORMATS](variables/EXPORT_FORMATS.md) | - `object`: plain JSON-safe data (`EncodedRollData` / `EncodedHistoryData`) - `json`: that data as a JSON string - `base64`: that JSON string, base64-encoded (UTF-8) |
| [NON\_FINITE\_NUMBERS](variables/NON_FINITE_NUMBERS.md) | The numbers JSON can't represent, by their tag. |

## Functions

| Function | Description |
| ------ | ------ |
| [roll](functions/roll.md) | Shorthand for `new Roll(input, options)`: rolls notation (or an AST) once, without a history. |
