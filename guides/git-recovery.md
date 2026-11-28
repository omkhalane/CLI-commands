# Git undo, reset and recovery

Unstage files, undo published commits and recover local history safely.

**Topic:** Git · **Level:** Intermediate

## Overview

Undo operations differ in which Git states they affect. restore --staged only changes the index; revert adds a commit; reset can move the branch and optionally overwrite local files.

## Before you begin

Distinguish the working tree, staging area and commit history before choosing an undo command.

## Command reference

```text
git restore --staged notes.txt
```

Unstage changes while preserving the working file.

```text
git diff
```

Inspect unstaged changes.

```text
git revert COMMIT
```

Create a new commit reversing a previous commit; replace COMMIT.

```text
git reflog
```

Inspect local reference history for recoverable commits.

```text
git branch rescue COMMIT
```

Create a recovery branch at a known commit.

```text
git reset --soft HEAD~1
```

Move the branch back one commit while retaining staged changes.

```text
git stash push -u -m "work in progress"
```

Temporarily store tracked and untracked changes.

## Examples

Create a rescue branch at HEAD before trying history changes. Use git reflog to find previous local reference positions.

```text
git status
git log --oneline -n 5
git reflog
```

## Troubleshooting

Reflog cannot reconstruct uncommitted content discarded by a hard reset. Make a backup or stash before risky operations.

## Safety and portability

git reset --hard and git restore without --staged can discard local work. Prefer revert on shared history. Reflog is local and cannot guarantee recovery of uncommitted data.

## See also

- [Official documentation](https://git-scm.com/docs/git-reset)
- [Git basics and commits](git-basics.md)
- [Git branches, merges and remotes](git-branches.md)
- [Git diffs and inspection](git-diff.md)
- [Git rebase, conflicts and stashing](git-rebase.md)
- [git reset reference](../reference/git-reset.md)
- [git revert reference](../reference/git-revert.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/git-recovery/)
