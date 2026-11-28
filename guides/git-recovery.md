# Git undo, reset and recovery

Unstage files, undo published commits and recover local history safely.

**Topic:** Git · **Level:** Intermediate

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
git status
git log --oneline -n 5
git reflog
```

## Safety and troubleshooting

git reset --hard and git restore without --staged can discard local work. Prefer revert on shared history. Reflog is local and cannot guarantee recovery of uncommitted data.

## Official reference

- https://git-scm.com/docs/git-reset

## Related guides

- [Git basics and commits](git-basics.md)
- [Git branches, merges and remotes](git-branches.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/git-recovery/)
