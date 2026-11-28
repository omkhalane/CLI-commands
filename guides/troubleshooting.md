# Command-line troubleshooting workflow

Diagnose command not found, permissions, failed builds and network errors systematically.

**Topic:** Shell · **Level:** Beginner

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
pwd
command -v git
git --version
git status -sb
```

## Safety and troubleshooting

Do not fix permission errors by defaulting to sudo or chmod 777. Redact secrets, usernames and private URLs before sharing logs.

## Official reference

- https://www.gnu.org/software/bash/manual/

## Related guides

- [Terminal fundamentals](terminal.md)
- [Bash scripting and pipelines](bash.md)
- [Text processing with grep, sed, awk and jq](text-tools.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/troubleshooting/)
