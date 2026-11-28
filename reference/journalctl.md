# journalctl

Query the systemd journal.

## Syntax

```text
journalctl [OPTIONS]
```

## Description

Linux with systemd journal and suitable access.

## Options and arguments

- `-u UNIT` — Filter unit.
- `-b` — Current boot.
- `-n N` — Last N entries.
- `--since TIME` — Filter by starting time.
- `-f` — Follow new entries.

## Examples

```text
journalctl -b -p warning
```

Inspect boot warnings.

```text
journalctl -u ssh -n 50
```

Read recent SSH service messages.

## Behavior and caveats

Logs may include private details. Read-only access may depend on group membership and system policy.

## See also

- [Official documentation](https://www.freedesktop.org/software/systemd/man/latest/journalctl.html)
- [Reading and troubleshooting logs](../guides/logs.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/journalctl/)
