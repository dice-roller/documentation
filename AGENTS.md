# Documentation guidelines

- Always use the `javascript` language identifier for fenced code blocks containing dice notation, so syntax highlighting is consistent.
- Use a space before roll descriptions by default. Whitespace is optional; when demonstrating both forms, show the spaced form first.

## JavaScript guidelines

- Use template literals for strings containing variable interpolation instead of concatenating strings with `+`.

## Notation declarations

Use the following command-line-style syntax conventions for every `**Notation:**` label documenting dice types, dice quantities or modifiers, including on roll group pages. These conventions describe the syntax; they are not dice notation themselves. Do not apply them to actual roll examples, playground inputs, or other notation in the documentation.

- Format the entire declaration as a single inline code span.
- Use `<name>` for a placeholder that must be replaced with a value.
- Use `[x]` for an optional element, including any literal prefix that must be omitted with it (e.g. `[:<amount>]`). Nest brackets where appropriate (e.g. `[#[<size>]]`).
- Use `|` for mutually exclusive alternatives, without surrounding spaces. Use `{x|y}` for a required choice and `[x|y]` for an optional choice. Do not use `/` or the word `or` as alternative separators.
- Use `...` after a repeatable element or group. For zero or more repetitions, use an optional repeated group such as `[,<value>]...`, or place the repeatable element and ellipsis inside optional brackets.
- Quote literal characters that would otherwise be syntax markers using double quotes (e.g. `"{"`, `"}"`, `"..."`). The quotes are not part of the actual roll. Unmarked characters are literal, including parentheses in expressions. Do not insert spaces into a declaration unless they are part of the actual syntax.
- Use consistent placeholder names: `<number>`, `<count>`, `<sides>`, `<start>`, `<end>`, `<step>`, `<value>`, `<limit>`, `<amount>`, `<size>`, `<cp>` (compare point), and `<expression>`. Explain constraints and defaults in the accompanying text rather than encoding them in the label.
- Check declarations against the current dice roller parser and supported behaviour. Show all applicable optional arguments and mutually exclusive choices; do not advertise unsupported syntax.
- Keep declarations identical wherever the same modifier is documented (including roll groups). Reuse a shared notation helper if one is available.

Examples:

- Standard dice: `d{<sides>|(<expression>)}`
- Fudge dice: `dF[.{1|2}]`
- Range dice: `d"{"<start>{"..."|:|:<step>:}<end>"}"`
- Face dice: `d"{"<value>[,<value>]..."}"`
- Min: `min<number>`
- Explode: `![<limit>][:<amount>][<cp>][#[<size>]]`
- Re-roll: `r[o|<limit>][:<amount>][<cp>]` (before matching-set re-roll support; include the matching suffix when supported).
- Keep: `k[h|l]{<count>|(<expression>)}`
- Map: `map(<expression>)`
- Critical success: `cs[<cp>][#[<size>]]`
- Sort: `s[a|d]`
