# ls

List directory entries.

## Syntax

```text
ls [OPTION]... [FILE]...
```

## Description

GNU coreutils on Linux; macOS/BSD options can differ.

## Options and arguments

- `-a` — Include entries whose names begin with a dot.
- `-l` — Use long listing format.
- `-h` — Human-readable sizes with -l or -s.
- `-d` — List the directory itself, not its contents.

## Examples

```text
ls -lah
```

Inspect hidden files, sizes and permissions.

```text
ls -ld .
```

Inspect the current directory itself.

## Behavior and caveats

Exit status is zero on successful listing; nonzero indicates a problem. Filenames can contain newlines, so avoid parsing ls output in scripts.

## See also

- [Official documentation](https://www.gnu.org/software/coreutils/manual/html_node/ls-invocation.html)
- [Linux files and directories](../guides/linux-files.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/ls/)
