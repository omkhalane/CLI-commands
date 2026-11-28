# Bash scripting and pipelines

Write small Bash scripts with variables, loops, pipes and error handling.

**Topic:** Shell · **Level:** Intermediate

## Overview

Shell pipelines connect streams, while control constructs select which commands run. An exit status conveys success or failure; the last command normally determines pipeline status unless pipefail is enabled.

## Before you begin

Use Bash for these examples; POSIX sh does not support every Bash feature.

## Command reference

```text
bash -n script.sh
```

Check script syntax without executing it.

```text
printf '%s\n' "$HOME"
```

Print a quoted variable.

```text
grep -n 'ERROR' app.log | head -n 10
```

Filter log lines and show the first ten.

```text
for f in ./*.txt; do [ -f "$f" ] && printf '%s\n' "$f"; done
```

Iterate through matching files while handling an unmatched glob.

```text
read -r -p 'Name: ' name
```

Read a line without interpreting backslashes.

```text
bash script.sh
```

Execute a reviewed script using Bash.

## Examples

Validate a script with bash -n and test it on small inputs. Use printf for predictable output and quote variable expansions.

```text
printf '%s\n' ok ERROR ok > app.log
grep -n 'ERROR' app.log
bash -c 'set -euo pipefail; printf "%s\n" ready'
```

## Troubleshooting

set -e does not handle all error cases. Test expected failures explicitly and avoid assuming that a pipeline succeeded merely because its final command did.

## Safety and portability

Quote expansions and use -- when tools support it for filenames beginning with a hyphen. set -e has exceptions; explicitly handle expected failures. Avoid eval on untrusted strings.

## See also

- [Official documentation](https://www.gnu.org/software/bash/manual/)
- [Terminal fundamentals](terminal.md)
- [Text processing with grep, sed, awk and jq](text-tools.md)
- [Command-line troubleshooting workflow](troubleshooting.md)
- [Shell quoting and expansion](shell-expansion.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/bash/)
