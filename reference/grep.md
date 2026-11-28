# grep

Search input for matching lines.

## Syntax

```text
grep [OPTION]... PATTERN [FILE]...
```

## Description

GNU grep and many POSIX implementations.

## Options and arguments

- `-i` — Ignore case.
- `-n` — Include line numbers.
- `-F` — Treat pattern as literal text.
- `-r` — Search directories recursively (GNU/BSD).

## Examples

```text
grep -n -i 'error' app.log
```

Find error lines.

```text
grep -F 'a.b' notes.txt
```

Match literal a.b.

## Behavior and caveats

Exit status 0 means a match, 1 means no match, and 2 normally indicates an error. Treat no-match separately from failure.

## See also

- [Official documentation](https://www.gnu.org/software/grep/manual/)
- [Text processing with grep, sed, awk and jq](../guides/text-tools.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/grep/)
