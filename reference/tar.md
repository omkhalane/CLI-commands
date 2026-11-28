# tar

Create, list and extract archives.

## Syntax

```text
tar [OPTIONS] [FILE...]
```

## Description

GNU tar; BSD tar has some option differences.

## Options and arguments

- `-c` — Create archive.
- `-t` — List archive contents.
- `-x` — Extract.
- `-z` — Use gzip compression.
- `-f FILE` — Select archive file.

## Examples

```text
tar -czf backup.tar.gz project/
```

Create compressed archive.

```text
tar -tzf backup.tar.gz
```

Inspect archive contents.

## Behavior and caveats

Extract untrusted archives into an empty directory as an unprivileged user. Inspect paths and symlinks first.

## See also

- [Official documentation](https://www.gnu.org/software/tar/manual/)
- [Archives and compression](../guides/archives.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/tar/)
