# Text processing with grep, sed, awk and jq

Search logs, transform text and extract structured JSON data.

**Topic:** Shell · **Level:** Intermediate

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
printf '%s\n' '{"name":"CLI"}' > data.json
jq -r '.name' data.json
```

## Safety and troubleshooting

Review output before using in-place editing. Use a CSV-aware parser for quoted CSV fields; awk field splitting alone is not sufficient.

## Official reference

- https://jqlang.org/manual/

## Related guides

- [Terminal fundamentals](terminal.md)
- [Bash scripting and pipelines](bash.md)
- [Command-line troubleshooting workflow](troubleshooting.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/text-tools/)
