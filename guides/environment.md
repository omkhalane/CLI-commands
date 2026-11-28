# Environment variables and PATH

Configure environment variables and understand command lookup.

**Topic:** Shell · **Level:** Beginner

## Overview

Shell variables are not automatically inherited by child processes unless exported.

## Before you begin

Shell variables are not automatically inherited by child processes unless exported.

## Command reference

```text
printf '%s\n' "$PATH"
```

Display the executable search path.

```text
export APP_ENV=development
```

Export a variable to child processes.

```text
APP_ENV=test printenv APP_ENV
```

Set a variable for one command invocation.

```text
unset APP_ENV
```

Remove a shell variable.

```text
type -a python3
```

Show how Bash resolves a command.

```text
printf '%s\n' "$SHELL"
```

Inspect the configured login shell; it need not be the active shell.

## Examples

Display the executable search path. Export a variable to child processes. Set a variable for one command invocation.

```text
export APP_ENV=development
printenv APP_ENV
unset APP_ENV
```

## Troubleshooting

Never commit .env files with secrets. Avoid adding writable or untrusted directories to the beginning of PATH.

## Safety and portability

Never commit .env files with secrets. Avoid adding writable or untrusted directories to the beginning of PATH.

## See also

- [Official documentation](https://www.gnu.org/software/bash/manual/html_node/Environment.html)
- [Terminal fundamentals](terminal.md)
- [Bash scripting and pipelines](bash.md)
- [Text processing with grep, sed, awk and jq](text-tools.md)
- [Command-line troubleshooting workflow](troubleshooting.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/environment/)
