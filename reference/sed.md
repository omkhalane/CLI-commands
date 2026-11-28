# sed

Transform text with a stream editor.

## Syntax

```text
sed [OPTION]... SCRIPT [FILE]...
```

## Description

Examples use portable substitution; -i differs on GNU and BSD.

## Options and arguments

- `s/OLD/NEW/g` — Replace all matches on each line.
- `-n` — Suppress automatic printing.
- `-e SCRIPT` — Add an editing script.

## Examples

```text
sed 's/old/new/g' input.txt
```

Print changed text without modifying input.

```text
sed -n '1,5p' input.txt
```

Print the first five lines.

## Behavior and caveats

Preview transformations before in-place edits. Backreferences and regex dialects can affect matching.

## See also

- [Official documentation](https://www.gnu.org/software/sed/manual/sed.html)
- [Text processing with grep, sed, awk and jq](../guides/text-tools.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/sed/)
