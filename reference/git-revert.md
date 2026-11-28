# git revert

Create a commit reversing an earlier commit.

## Syntax

```text
git revert [OPTIONS] COMMIT...
```

## Description

Git repository with a clean working tree recommended.

## Options and arguments

- `--no-edit` — Use the generated message.
- `--no-commit` — Apply inverse changes without committing.
- `--abort` — Abandon in-progress revert.

## Examples

```text
git revert COMMIT
```

Reverse a selected commit.

```text
git revert --no-edit COMMIT
```

Use generated revert message.

## Behavior and caveats

Reverting merge commits requires selecting a mainline parent. Review effects and conflicts before pushing.

## See also

- [Official documentation](https://git-scm.com/docs/git-revert)
- [Git undo, reset and recovery](../guides/git-recovery.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/git-revert/)
