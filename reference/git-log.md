# git log

Inspect commit history.

## Syntax

```text
git log [OPTIONS] [REVISION...]
```

## Description

Git repository required.

## Options and arguments

- `--oneline` — Compact commit summaries.
- `-n N` — Limit number of commits.
- `--graph` — Draw ancestry graph.
- `--all` — Include all refs.

## Examples

```text
git log --oneline -5
```

List recent commits.

```text
git log --graph --oneline --all
```

Inspect branch history.

## Behavior and caveats

Commit timestamps and author identity are metadata, not proof of actual identity or review.

## See also

- [Official documentation](https://git-scm.com/docs/git-log)
- [Git basics and commits](../guides/git-basics.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/git-log/)
