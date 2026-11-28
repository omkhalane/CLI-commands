# Git branches, merges and remotes

Create branches, synchronize remotes and resolve merge conflicts.

**Topic:** Git · **Level:** Intermediate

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
git fetch origin
git switch main
git pull --ff-only
git switch -c feature/docs
```

## Safety and troubleshooting

If a merge conflicts, inspect git status, edit conflict markers, stage resolutions and commit. Use git merge --abort to abandon an in-progress merge. Do not force push shared branches.

## Official reference

- https://git-scm.com/docs/git-merge

## Related guides

- [Git basics and commits](git-basics.md)
- [Git undo, reset and recovery](git-recovery.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/git-branches/)
