# git switch

Switch or create branches.

## Syntax

```text
git switch [OPTIONS] BRANCH
```

## Description

Git 2.23 or newer.

## Options and arguments

- `-c BRANCH` — Create and switch to a branch.
- `--detach COMMIT` — Switch to detached HEAD.
- `-` — Switch to the previously checked-out branch.

## Examples

```text
git switch -c feature/docs
```

Create feature branch.

```text
git switch main
```

Return to main.

## Behavior and caveats

Commit or stash conflicting local changes before switching. Detached HEAD commits should be saved to a branch.

## See also

- [Official documentation](https://git-scm.com/docs/git-switch)
- [Git branches, merges and remotes](../guides/git-branches.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/git-switch/)
