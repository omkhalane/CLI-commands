# Shell quoting and expansion

Understand globbing, quoting, command substitution and word splitting.

**Topic:** Shell · **Level:** Intermediate

## Overview

Use Bash in a scratch directory. Expansion happens before a command receives its arguments.

## Before you begin

Use Bash in a scratch directory. Expansion happens before a command receives its arguments.

## Command reference

```text
printf '%s\n' "$HOME"
```

Double quotes preserve spaces while allowing variable expansion.

```text
printf '%s\n' '$HOME'
```

Single quotes preserve literal text.

```text
printf '%s\n' ./*.txt
```

Expand a filename pattern before invoking printf.

```text
name=$(basename "$PWD")
```

Capture standard output in a shell variable.

```text
printf '%s\n' "${name:-unknown}"
```

Use a fallback when the variable is unset or empty.

## Examples

Double quotes preserve spaces while allowing variable expansion. Single quotes preserve literal text. Expand a filename pattern before invoking printf.

```text
name='two words'
printf '<%s>\n' "$name"
printf '<%s>\n' $name
```

## Troubleshooting

Avoid unquoted variables in file operations. Do not use eval to parse arbitrary input.

## Safety and portability

Avoid unquoted variables in file operations. Do not use eval to parse arbitrary input.

## See also

- [Official documentation](https://www.gnu.org/software/bash/manual/html_node/Shell-Expansions.html)
- [Terminal fundamentals](terminal.md)
- [Bash scripting and pipelines](bash.md)
- [Text processing with grep, sed, awk and jq](text-tools.md)
- [Command-line troubleshooting workflow](troubleshooting.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/shell-expansion/)
