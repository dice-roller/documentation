---
sidebar: auto
sidebarDepth: 2
---

# Contributing

Thanks for helping out with the dice roller!

The following is a set of guidelines for contributing to the library. They explain the process to get started, and
ensure that it's as easy as possible for people to work with the project.

This guide covers contributions to v5. For new features or work on the current major version, follow the [latest contribution guide](https://dice-roller.github.io/documentation/contributing/).

## Code of Conduct

Check out our [Code of Conduct](./code-of-conduct.md).

## I have a question

Please use the [GitHub discussion board](https://github.com/dice-roller/rpg-dice-roller/discussions) to raise questions.

## How to contribute

### Reporting bugs

::: tip
Before raising a ticket, please check it hasn't already been raised!
:::

If you find a bug, please let us know.

#### Before submitting a bug report

* [Search through existing tickets](https://github.com/dice-roller/rpg-dice-roller/issues?q=is%3Aissue+label%3Abug) to
  see if the issue has already been reported.
    * If it has, and the issue is still _open_, add a comment to it, rather than creating a new ticket.
    * If it has, and the issue is _closed_, see if any suggested fix resolves the issue for you.

#### How to submit a bug report

Bugs are tracked as GitHub issues, and you
can [report a bug through GitHub](https://github.com/dice-roller/rpg-dice-roller/issues/new/choose).

Explain the problem in as much detail as possible, including any additional details that could help to reproduce the
problem.

* **Use a clear and descriptive title** for the issue, that identifies the problem.
* **Describe the exact steps which reproduce the problem** with as much detail as possible.
* **Provide specific examples to demonstrate the steps.** Include links to source code, or copy/paste code snippets. If
  providing code snippets, please
  use [Markdown code blocks](https://help.github.com/en/github/writing-on-github/creating-and-highlighting-code-blocks).
* **Describe the behaviour that you observed after following the steps** and explain why this is a problem.
* **Describe the behaviour that you expected to see and why.**
* **Include any screenshots** if relevant.
* **If you receive any error messages**, `console` output, or similar, please include them.
* **Provide the library version number** that you're using. If it's not the latest v5 release, can you reproduce the problem in the latest v5 release? If possible, also check the current major version.

### Suggesting improvements and new features

We'd love to hear any ideas you've got for new features or improvements. Following these guidelines helps us to
understand your suggestion better.

#### Before submitting a feature suggestion

* **Check the latest major version.** The feature may already be available there. New features should normally be proposed for the current major version.
* [Search through existing tickets](https://github.com/dice-roller/rpg-dice-roller/issues?q=is%3Aissue+label%3Aenhancement,suggestion,question)
  to see if the feature has already been suggested. If it has, add a comment to the existing one, rather than creating a
  new one.

#### How to submit a feature suggestion

Feature suggestions are tracked as GitHub tickets, and you
can [suggest a feature through GitHub](https://github.com/dice-roller/rpg-dice-roller/issues/new/choose).

* **Use a clear and descriptive title** for the ticket, that identifies the suggestion.
* **Provide a step-by-step description of the feature** with as much detail as possible.
* **Provide any relevant examples to demonstrate the feature**, such as code snippets.
* **Describe the current behaviour** and **explain the behaviour you'd like to see instead** and why.
* **Include any screenshots** if relevant.
* **Explain why the feature would be useful**

### Contributing code

If you want to help out with the development itself then please dive in.

#### Finding something to work on

If you're unsure where to begin, you can start by having a look at the tickets flagged
as ["help wanted" or "good first issue"](https://github.com/dice-roller/rpg-dice-roller/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22,%22good+first+issue%22),
and see if you can help with any of them.

If there aren't any flagged as with either label, that doesn't mean we don't want your help! Generally, we're happy for
people to dig into any ticket that hasn't been assigned to someone.
A ticket that has been assigned means that someone else is working on it.

So have a look around the open tickets and see if you feel as though you can help with any of them.

If you've got an idea for a feature, but there isn't a ticket for it, feel free
to [create one](#suggesting-improvements-and-new-features) and assign it to yourself.
This way, it's easier to keep track on what is being worked on, and we can try to ensure that multiple people aren't
unknowingly working on the same thing.

#### Setting up

The code is stored in a Git repository. To get started
either [clone or fork the repository](https://github.com/dice-roller/rpg-dice-roller).

For changes specifically to v5, create a branch from [`releases/v5`](https://github.com/dice-roller/rpg-dice-roller/tree/releases/v5) using the format `feature/name`, for example `feature/fix-exploding-dice`.

For changes to this documentation, branch from [`versions/v5`](https://github.com/dice-roller/documentation/tree/versions/v5) in the documentation repository.

See the [Branching model](#branching-model) section for more information.

#### File structure

The project file structure is split up into logical groups:

```
/
|- demo/
|- lib/
   |- esm/
   |- umd/
|- src/
|- tests/
```

* `root` contains mostly meta files, such as the `.babelrc`, `eslintrc.json`. `rollup.config.js` and other files used
  for the generation of the library.
* `lib` contains the compiled Javascript files, in both EcmaScript and UMD versions, in the `esm` and `umd` directories
  respectively.

  Do **not** manually change the files in this directory as any changes will be overwritten.
* `src` is where the magic happens. This contains all the source Javascript ES modules that get compiled into the `lib`
  directory. It is these files that you should modify.
* `tests` contain [Jest tests](#testing-your-code). If you make changes to the source code, you should update / add
  tests to cover the changes.

#### Compiling and building the code

If you want to see what how your code functions, you'll need to compile the source code to the `lib` directory. There
are several ways of doing this, depending on the required outcome.

There are several scripts to help:

```bash
# compile compressed / minified the ES and UMD files
npm run build

# compile un-compressed version of the ES and UMD files
npm run build:dev

# watch the `src` directory for changes and compile un-compressed ES files on change
npm run watch
```

#### Testing your code

We utilise both a [JavaScript linter](#javascript-style-guide) and a [testing framework](#testing) to ensure that all
code conforms to certain standards and any new code doesn't break existing code, or otherwise behave unexpectedly.

You do **not** need to build / compile the code before linting or testing. Both the linter and tests run on the original
source code.

**All code must pass both the linter and the tests.** You can read more about them in
the [Styles and standards](#styles-and-standards) section.

### Pull requests

When creating a pull request, there are several things that need to be considered, to ensure that the quality of the
library is kept, and that the code remains readable and manageable

Please follow these steps so that your pull request can be considered by the maintainers:

* Ensure all [tests](#testing) pass locally before creating a pull request. If they do not, explain the reason in
  description of the pull request.
* If the pull request relates to a ticket, ensure that the ticket number is referenced in the description of the pull
  request.
* Provide a description of what the pull request is trying to achieve. If there is a related ticket, then the
  description can be brief. Otherwise, please provide enough detail for the reviewer to understand what bug it fixes, or
  feature it implements, and why.
* Follow the [style guides](#styles-and-standards).
* After submitting your pull request, verify that
  all [status checks](https://help.github.com/articles/about-status-checks/) are passing.

::: tip What if the tests / status checks are failing?
Check what is failing. If you believe that the failure is unrelated to your change, please leave a comment on the pull
request explaining why you believe the failure is unrelated. A maintainer can re-run the status checks and determine if
it's a false positive, or otherwise unrelated to your changes.
:::

Open your pull request against `releases/v5` for v5 library changes, or `versions/v5` for v5 documentation changes. If you're unsure whether a change is appropriate for v5, ask in the related issue or discussion.

## Styles and standards

### Git

#### Branching model

* `releases/v5` is the v5 library release branch.
* `versions/v5` is the v5 documentation branch in the documentation repository.
* `main` and `next` are used for the current and upcoming major versions, respectively. Follow the latest contribution guide for work on those versions.

Make your changes on a feature branch and open a pull request against the branch you started from.

#### Commit messages

* Use the present tense (e.g. "Add feature" not "Added feature").
* Use the imperative mood (e.g. "Enhance fudge die rolls" not "Enhances fudge die rolls").
* Limit the first line to 72 characters or fewer.
* Reference relevant ticket numbers after the first line.

### JavaScript style guide

All JavaScript must adhere to the [Airbnb standard style](https://airbnb.io/javascript/). This is to make sure that the
code is readable and more maintainable for everyone.

We use [ESLint](https://eslint.org/) to ensure that the syntax is correct and meets the standards.

You can check if the code conforms to the standards by running the following in the console:

```bash
npm run lint
```

If there are problems, it will show you the files and line numbers for each issue.

### Testing

We use [Jest](https://jestjs.io/) to test the library. The tests can be found in the `/tests` directory.

When writing tests, ensure that they are thoughtfully-worded, and well-structured, so that it is both easy to understand
and maintain.

You can check if the code passes all the tests by running the following in the console:

```bash
npm test
```

This generates the parser and runs the [JavaScript linter](#javascript-style-guide) before executing the tests, so if either preparation step fails, the tests will not run.

### Use of AI

You’re welcome to use AI tools to help write code, improve documentation, or draft issues and comments. The same 
contribution guidelines apply whether or not you use AI.

Please review and verify anything you submit. If you’re reporting a bug, check that you can reproduce it. If you’re
opening a pull request, make sure you understand the changes, can explain why they’re needed, and have run the relevant
tests. Be prepared to answer questions about your contribution.

Maintainers may close or remove spam, irrelevant submissions, or bulk-generated content posted without meaningful 
review. Accounts that repeatedly post this material or engage in deliberate abuse may be blocked from participating in
the project.
