# Reading and troubleshooting logs

Inspect service logs, follow updates and filter errors.

**Topic:** DevOps · **Level:** Intermediate

## Overview

Use local application logs or services you are authorized to inspect.

## Before you begin

Use local application logs or services you are authorized to inspect.

## Command reference

```text
tail -n 100 app.log
```

Read the last 100 lines.

```text
tail -F app.log
```

Follow a file, retrying when it is replaced.

```text
grep -n -i error app.log
```

Find error messages and line numbers.

```text
journalctl -b -p warning
```

Read current-boot warnings and more severe logs.

```text
journalctl -u ssh --since '1 hour ago'
```

Filter a systemd service by time.

```text
docker logs --since 10m CONTAINER
```

Inspect recent container output.

## Examples

Read the last 100 lines. Follow a file, retrying when it is replaced. Find error messages and line numbers.

```text
printf '%s\n' 'INFO started' 'ERROR failed' > app.log
grep -n -i error app.log
tail -n 10 app.log
```

## Troubleshooting

Logs may expose secrets or personal information. Redact sensitive fields before sharing, and preserve relevant logs before restarting services.

## Safety and portability

Logs may expose secrets or personal information. Redact sensitive fields before sharing, and preserve relevant logs before restarting services.

## See also

- [Official documentation](https://www.freedesktop.org/software/systemd/man/latest/journalctl.html)
- [SSH and secure file transfer](ssh.md)
- [Docker containers and images](docker.md)
- [Kubernetes kubectl essentials](kubernetes.md)
- [Docker Compose applications](containers-compose.md)
- [journalctl reference](../reference/journalctl.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/logs/)
