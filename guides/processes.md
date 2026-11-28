# Linux processes, services and disk usage

Inspect running processes, system resources and systemd services.

**Topic:** Linux · **Level:** Intermediate

## Overview

A process has an identifier, ownership and resource use. A service manager may supervise processes and restart them according to policy. Disk capacity and file sizes are separate measures.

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

## Examples

Use ps for a snapshot, top for live observation, and journalctl for service diagnostics. Compare df with du if a disk appears unexpectedly full.

```text
uptime
free -h
df -h
ps aux | head -n 10
```

## Troubleshooting

If a service is failing, inspect status and logs before restarting. Deleted-but-open files may account for differences between df and du.

## Safety and portability

Check the PID and ownership before sending a signal. SIGKILL prevents cleanup; use only if graceful termination fails. Avoid changing production services without authorization.

## See also

- [Official documentation](https://www.freedesktop.org/software/systemd/man/latest/)
- [Linux files and directories](linux-files.md)
- [Linux permissions and ownership](permissions.md)
- [Networking and HTTP commands](networking.md)
- [Linux package management](packages.md)
- [ps reference](../reference/ps.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/processes/)
