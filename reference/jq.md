# jq

Filter and transform JSON data.

## Syntax

```text
jq [OPTIONS] FILTER [FILE...]
```

## Description

Requires jq.

## Options and arguments

- `-r` — Print strings without JSON quoting.
- `-e` — Set exit status based on last result.
- `.key` — Select a property.
- `.[]` — Iterate array elements or object values.

## Examples

```text
jq -r '.name' data.json
```

Print a name string.

```text
jq '.items | length' data.json
```

Count array entries.

## Behavior and caveats

Quote filters for the shell. Missing keys may produce null; use -e or explicit validation when required.

## See also

- [Official documentation](https://jqlang.org/manual/)
- [Text processing with grep, sed, awk and jq](../guides/text-tools.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/jq/)
