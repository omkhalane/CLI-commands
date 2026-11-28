# Bash scripting and pipelines

Write small Bash scripts with variables, loops, pipes and error handling.

**Topic:** Shell · **Level:** Intermediate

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
printf '%s\n' ok ERROR ok > app.log
grep -n 'ERROR' app.log
bash -c 'set -euo pipefail; printf "%s\n" ready'
```

## Safety and troubleshooting

Quote expansions and use -- when tools support it for filenames beginning with a hyphen. set -e has exceptions; explicitly handle expected failures. Avoid eval on untrusted strings.

## Official reference

- https://www.gnu.org/software/bash/manual/

## Related guides

- [Terminal fundamentals](terminal.md)
- [Text processing with grep, sed, awk and jq](text-tools.md)
- [Command-line troubleshooting workflow](troubleshooting.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/bash/)
