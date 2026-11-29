---
sidebarDepth: 1
---

# Introduction

This library is a JS based dice roller that can roll various types of dice and modifiers, along with mathematical equations.

It's main purpose is for use in pen and paper / tabletop RPGs, like Dungeons & Dragons, Pathfinder, Cyberpunk, Warhammer etc., where players have to roll complicated combinations of dice.


## How it works

Dice can be rolled through the use of "notations", which are strings of characters that tell the parser which dice and modifiers to roll.

You can read more about it in the [Notation section](notation/readme.md).


##  How random is it?

This library uses [pseudo random number generation](https://en.wikipedia.org/wiki/Pseudorandom_number_generator) (PRNG) to determine die rolls. It is not _true_ random, but it is suitable for most purposes. PRNGs are used globally for computer-based random number generation.

It is more than sufficient for the vast majority of uses. However, if your needs require, you can [modify the RNG engine](customisation.md#random-number-generation).


## Features

### Different dice types

* [Standard dice](notation/dice.md#standard)
* [Percentile dice](notation/dice.md#percentile)
* [Fudge / fate dice](notation/dice.md#fudge-fate-dice)

### Roll modifiers

* [Exploding](notation/modifiers.md#exploding)
* [Compounding](notation/modifiers.md#compounding)
* [Penetrating](notation/modifiers.md#penetrating)
* [Keep rolls](notation/modifiers.md#keep)
* [Drop rolls](notation/modifiers.md#drop)
* [Re-roll](notation/modifiers.md#re-roll)
* [Unique](notation/modifiers.md#unique)
* [Target success](notation/modifiers.md#target-success-dice-pool)
* [Target failure](notation/modifiers.md#target-failures-dice-pool)
* [Max](notation/modifiers.md#max-max)
* [Min](notation/modifiers.md#min-min)
* [Sort dice](notation/modifiers.md#sorting)

### Advanced

* [Group rolls](notation/group-rolls.md)

### Mathematical equations

* [Operators](notation/maths.md#operators)
* [Functions](notation/maths.md#functions)
* [Easy min / max / average total calculations](usage.md#roll-totals)

### Customisation

* [Random number generator](customisation.md#random-number-generator)
* [Exporting](usage.md#export-rolls) / [importing rolls](usage.md#import-rolls)


## Usage in the wild

### Official

The following package releases are compatible with RPG Dice Roller v5:

* [Vue components v1](https://www.npmjs.com/package/@dice-roller/vue/v/1.4.0) (`@dice-roller/vue@1`) - Vue components for displaying and rolling dice.
* [VuePress plugin v1](https://github.com/dice-roller/vuepress-plugin/tree/v1.5.2) (`@dice-roller/vuepress-plugin-dice-roller@1`) - Dice roller plugin used in this documentation.
* [CLI v1](https://github.com/dice-roller/cli/tree/v1.1.2) (`@dice-roller/cli@1`) - Command line interface for rolling dice. See the [CLI guide](cli.md).


## Environment support

Version 5 uses modern JavaScript and provides ES module and UMD builds. It is intended for modern browsers, including Firefox, Chrome, Opera, Safari and Microsoft Edge, and compatible Node.js environments.

The UMD build can be used in environments that do not support ES modules, provided they support the JavaScript features required by the library and its dependencies.

::: warning Node.js
The supported Node.js versions depend on the v5 release you install. The badge below reads the declared Node.js engine requirement from the latest v5 release (`release-5` on npm).

Check the `engines.node` field in the package metadata for the specific v5 release you use. Other Node.js versions may work, but are not guaranteed to.

![Supported node version](https://img.shields.io/node/v/@dice-roller/rpg-dice-roller/release-5?label=node)
:::

::: danger Internet Explorer
We do **not** support IE, and the library will **not** work in IE (Check out Microsoft Edge instead!).

It _may_ be possible to make it work by creating polyfills for functionality that is missing in IE, but we cannot guarantee it.
:::
