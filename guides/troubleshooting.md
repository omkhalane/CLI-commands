# Command-line troubleshooting workflow

Diagnose command not found, permissions, failed builds and network errors systematically.

**Topic:** Shell · **Level:** Beginner

## Overview

Diagnose failures from evidence: reproduce, inspect inputs and versions, isolate the failing layer, then change one thing at a time.

## Before you begin

Start with the exact error and the least invasive diagnostic. Record tool versions and reproduction steps.

## Command reference

```text
command -v python3
```

Check whether a command resolves in PATH.

```text
printf '%s\n' "$PATH"
```

Inspect PATH entries.

```text
ls -l script.sh
```

Check script permissions and ownership.

```text
bash -n script.sh
```

Validate Bash syntax.

```text
df -h
```

Check available disk space.

```text
curl -I https://example.com
```

Check an HTTP endpoint and response headers.

```text
git status -sb
```

Check repository state before changing code.

## Examples

Keep the command and exact output. Check working directory, dependencies, permissions and environment before trying configuration changes.

```text
pwd
command -v git
git --version
git status -sb
```

## Troubleshooting

If the problem disappears after a change, document what changed and why. Redact private details when sharing a reproduction.

## Safety and portability

Do not fix permission errors by defaulting to sudo or chmod 777. Redact secrets, usernames and private URLs before sharing logs.

## See also

- [Official documentation](https://www.gnu.org/software/bash/manual/)
- [Terminal fundamentals](terminal.md)
- [Bash scripting and pipelines](bash.md)
- [Text processing with grep, sed, awk and jq](text-tools.md)
- [Shell quoting and expansion](shell-expansion.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/troubleshooting/)
