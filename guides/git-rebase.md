# Git rebase, conflicts and stashing

Understand replaying commits, resolving conflicts and temporarily storing changes.

**Topic:** Git · **Level:** Advanced

## Overview

Use a personal branch, fetch first and ensure the working tree is clean.

## Before you begin

Use a personal branch, fetch first and ensure the working tree is clean.

## Command reference

```text
git fetch origin
```

Update remote-tracking references.

```text
git rebase origin/main
```

Replay current branch commits on the updated base.

```text
git status
```

Identify conflicted files during rebase.

```text
git rebase --continue
```

Continue after staging resolved files.

```text
git rebase --abort
```

Return to the pre-rebase state.

```text
git stash push -u -m 'draft'
```

Store changes including untracked files.

```text
git stash list
```

List stored work.

```text
git stash apply
```

Apply the most recent stash without removing it.

## Examples

Update remote-tracking references. Replay current branch commits on the updated base. Identify conflicted files during rebase.

```text
git status -sb
git fetch origin
git log --oneline --graph --all -15
```

## Troubleshooting

Rebase changes commit IDs. Do not rebase shared branches without agreement. A stash is local and is not a reliable backup.

## Safety and portability

Rebase changes commit IDs. Do not rebase shared branches without agreement. A stash is local and is not a reliable backup.

## See also

- [Official documentation](https://git-scm.com/docs/git-rebase)
- [Git basics and commits](git-basics.md)
- [Git branches, merges and remotes](git-branches.md)
- [Git undo, reset and recovery](git-recovery.md)
- [Git diffs and inspection](git-diff.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/git-rebase/)
