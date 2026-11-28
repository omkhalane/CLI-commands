# Git branches, merges and remotes

Create branches, synchronize remotes and resolve merge conflicts.

**Topic:** Git · **Level:** Intermediate

## Overview

A branch is a movable reference to a commit. Remote-tracking refs represent the last fetched remote state. Merge integrates histories; fast-forward simply advances a reference.

## Before you begin

Run in an existing repository. Remote examples assume origin and a main branch.

## Command reference

```text
git branch -a
```

List local and remote-tracking branches.

```text
git switch -c feature/docs
```

Create and switch to a new branch.

```text
git switch main
```

Switch to main.

```text
git merge feature/docs
```

Merge a feature into the current branch.

```text
git fetch --prune origin
```

Update remote-tracking refs and remove stale ones.

```text
git pull --ff-only
```

Fetch and update only when fast-forward is possible.

```text
git push -u origin feature/docs
```

Push the branch and establish upstream tracking.

```text
git cherry-pick COMMIT
```

Apply the changes introduced by a specific commit.

## Examples

Fetch before integrating changes, inspect branch divergence with git log --graph --all, and create a feature branch from the intended base.

```text
git fetch origin
git switch main
git pull --ff-only
git switch -c feature/docs
```

## Troubleshooting

If a fast-forward pull fails, branches have diverged. Choose a merge or rebase according to team policy rather than forcing the remote.

## Safety and portability

If a merge conflicts, inspect git status, edit conflict markers, stage resolutions and commit. Use git merge --abort to abandon an in-progress merge. Do not force push shared branches.

## See also

- [Official documentation](https://git-scm.com/docs/git-merge)
- [Git basics and commits](git-basics.md)
- [Git undo, reset and recovery](git-recovery.md)
- [Git diffs and inspection](git-diff.md)
- [Git rebase, conflicts and stashing](git-rebase.md)
- [git switch reference](../reference/git-switch.md)
- [git fetch reference](../reference/git-fetch.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/git-branches/)
