# Linux processes, services and disk usage

Inspect running processes, system resources and systemd services.

**Topic:** Linux · **Level:** Intermediate

## Before you begin

These examples target Linux; systemctl and journalctl require systemd.

## Command reference

```text
ps aux
```

List processes with CPU and memory information.

```text
top
```

Open a live process monitor.

```text
free -h
```

Display memory and swap usage.

```text
df -h
```

Show free space on mounted filesystems.

```text
lsblk
```

List block devices without modifying them.

```text
systemctl status ssh
```

Inspect a service; some distributions name it sshd.

```text
journalctl -u ssh -n 50
```

Read recent service logs if permitted.

```text
kill -TERM PID
```

Request graceful termination of a process you own; replace PID.

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
uptime
free -h
df -h
ps aux | head -n 10
```

## Safety and troubleshooting

Check the PID and ownership before sending a signal. SIGKILL prevents cleanup; use only if graceful termination fails. Avoid changing production services without authorization.

## Official reference

- https://www.freedesktop.org/software/systemd/man/latest/

## Related guides

- [Linux files and directories](linux-files.md)
- [Linux permissions and ownership](permissions.md)
- [Networking and HTTP commands](networking.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/processes/)
