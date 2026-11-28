# git reset

Move a branch or update the index.

## Syntax

```text
git reset [--soft|--mixed|--hard] [COMMIT]
```

## Description

Git repository required.

## Options and arguments

- `--soft` — Move HEAD without changing index or working files.
- `--mixed` — Move HEAD and update index; retain working files.
- `--hard` — Move HEAD, update index and overwrite tracked working files.

## Examples

```text
git reset --soft HEAD~1
```

Undo a local commit while keeping changes staged.

```text
git reset -- notes.txt
```

Unstage a path without moving HEAD.

## Behavior and caveats

Hard reset can destroy uncommitted changes. Prefer revert on published branches; create a rescue branch before rewriting.

## See also

- [Official documentation](https://git-scm.com/docs/git-reset)
- [Git undo, reset and recovery](../guides/git-recovery.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/git-reset/)
