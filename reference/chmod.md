# chmod

Change file mode permissions.

## Syntax

```text
chmod [OPTION]... MODE FILE...
```

## Description

POSIX-style mode syntax; extra flags vary by platform.

## Options and arguments

- `u+x` — Add owner execute permission.
- `600` — Owner read/write only.
- `644` — Owner read/write, group and others read.
- `-R` — Recurse; use only after reviewing the target tree.

## Examples

```text
chmod 600 private.txt
```

Restrict a private file.

```text
chmod u+x script.sh
```

Make a script executable for its owner.

## Behavior and caveats

A directory's execute bit allows traversal. Avoid chmod 777 and blind recursive changes.

## See also

- [Official documentation](https://www.gnu.org/software/coreutils/manual/html_node/chmod-invocation.html)
- [Linux permissions and ownership](../guides/permissions.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/chmod/)
