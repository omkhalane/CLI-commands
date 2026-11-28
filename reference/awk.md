# awk

Process text records and fields.

## Syntax

```text
awk [OPTION]... 'PROGRAM' [FILE]...
```

## Description

POSIX awk; GNU extensions may vary.

## Options and arguments

- `-F SEP` — Choose a field separator.
- `$1` — First field in the program.
- `NR` — Current record number.
- `NF` — Number of fields in current record.

## Examples

```text
awk '{print $1}' input.txt
```

Print first field.

```text
awk -F: '{print $1}' /etc/passwd
```

Print first colon-separated field on Unix-like systems.

## Behavior and caveats

Field splitting alone is not a CSV parser. Use an appropriate CSV library for quoted or multiline records.

## See also

- [Official documentation](https://www.gnu.org/software/gawk/manual/)
- [Text processing with grep, sed, awk and jq](../guides/text-tools.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/awk/)
