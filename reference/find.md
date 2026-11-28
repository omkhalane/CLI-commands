# find

Search directory trees using expressions.

## Syntax

```text
find [PATH...] [EXPRESSION]
```

## Description

GNU find; some predicates vary on BSD.

## Options and arguments

- `-type f` — Match regular files.
- `-name PATTERN` — Match a case-sensitive basename pattern.
- `-maxdepth N` — Limit depth on GNU find.
- `-print0` — Print NUL-separated paths for safe processing.

## Examples

```text
find . -type f -name '*.md'
```

Locate Markdown files.

```text
find . -maxdepth 1 -type d
```

List immediate directories, including the starting point.

## Behavior and caveats

Quote globs so find receives the pattern. Inspect matches before using -delete or -exec.

## See also

- [Official documentation](https://www.gnu.org/software/findutils/manual/html_mono/find.html)
- [Linux files and directories](../guides/linux-files.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/find/)
