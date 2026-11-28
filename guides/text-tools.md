# Text processing with grep, sed, awk and jq

Search logs, transform text and extract structured JSON data.

**Topic:** Shell · **Level:** Intermediate

## Overview

grep selects records, sed edits streams, awk processes fields and records, and jq understands structured JSON. Pick the tool that understands the input format.

## Before you begin

Examples use GNU-style tools where noted; jq and ripgrep may need installation.

## Command reference

```text
grep -n -i 'error' app.log
```

Search case-insensitively with line numbers.

```text
rg 'TODO' .
```

Search project files with ripgrep.

```text
sed 's/old/new/g' input.txt
```

Print replacements without changing the file.

```text
awk '{print $1}' input.txt
```

Print the first whitespace-separated field.

```text
sort input.txt | uniq -c
```

Count occurrences of identical lines.

```text
jq '.name' data.json
```

Extract a JSON property.

```text
jq -r '.items[] | .name' data.json
```

Print names from an array of objects.

## Examples

Filter a log using grep, aggregate a text file using sort and uniq, and extract a JSON field using jq. Keep intermediate outputs visible while developing a pipeline.

```text
printf '%s\n' '{"name":"CLI"}' > data.json
jq -r '.name' data.json
```

## Troubleshooting

A grep no-match result is not the same as an I/O error. Invalid JSON should be handled as a parse failure instead of relying on an empty result.

## Safety and portability

Review output before using in-place editing. Use a CSV-aware parser for quoted CSV fields; awk field splitting alone is not sufficient.

## See also

- [Official documentation](https://jqlang.org/manual/)
- [Terminal fundamentals](terminal.md)
- [Bash scripting and pipelines](bash.md)
- [Command-line troubleshooting workflow](troubleshooting.md)
- [Shell quoting and expansion](shell-expansion.md)
- [grep reference](../reference/grep.md)
- [sed reference](../reference/sed.md)
- [awk reference](../reference/awk.md)
- [jq reference](../reference/jq.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/text-tools/)
