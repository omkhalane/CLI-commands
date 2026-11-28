# ps

Show a snapshot of active processes.

## Syntax

```text
ps [OPTIONS]
```

## Description

Unix-like systems; option dialects vary.

## Options and arguments

- `aux` — BSD-style selection and detailed format.
- `-ef` — Unix-style full listing.
- `-p PID` — Select a process ID.
- `-o FORMAT` — Choose output fields.

## Examples

```text
ps aux
```

Inspect active processes.

```text
ps -p 1 -o pid,comm
```

Inspect process 1.

## Behavior and caveats

The command is a snapshot, not live monitoring. Command arguments may contain sensitive data.

## See also

- [Official documentation](https://man7.org/linux/man-pages/man1/ps.1.html)
- [Linux processes, services and disk usage](../guides/processes.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/ps/)
