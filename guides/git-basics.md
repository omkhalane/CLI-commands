# Git basics and commits

Learn git init, status, add, commit, diff and log with a local workflow.

**Topic:** Git · **Level:** Beginner

## Overview

Git has three common states: working tree, index and committed snapshots. git add copies selected content into the index; git commit records the staged snapshot.

## Before you begin

Git tracks snapshots. The staging area selects what goes into the next commit. Configure author identity separately from authentication.

## Command reference

```text
git --version
```

Check the installed Git version.

```text
git config --global user.name "Your Name"
```

Set your default commit author name.

```text
git config --global user.email "you@example.com"
```

Set your default commit author email; use a verified or private email if needed.

```text
git init -b main
```

Initialize a repository with main as its initial branch (Git 2.28+).

```text
git status -sb
```

Show concise status and branch information.

```text
git add notes.txt
```

Stage changes to a named file.

```text
git diff --cached
```

Review staged changes before committing.

```text
git commit -m "Add notes"
```

Create a commit from the index.

```text
git log --oneline -n 5
```

List up to five recent commits.

## Examples

Make a small edit and compare git diff with git diff --cached before and after staging. This makes the index visible.

```text
git init -b main
printf '%s\n' 'Notes' > notes.txt
git add notes.txt
git diff --cached
git commit -m "Add notes"
```

## Troubleshooting

If commit reports nothing to commit, inspect git status. If the author is missing, configure user.name and user.email, which do not authenticate a GitHub account.

## Safety and portability

The initial branch name is configurable. A commit sign-off (-s) is not a code review or cryptographic signature. Avoid committing secrets.

## See also

- [Official documentation](https://git-scm.com/docs)
- [Git branches, merges and remotes](git-branches.md)
- [Git undo, reset and recovery](git-recovery.md)
- [Git diffs and inspection](git-diff.md)
- [Git rebase, conflicts and stashing](git-rebase.md)
- [git status reference](../reference/git-status.md)
- [git add reference](../reference/git-add.md)
- [git commit reference](../reference/git-commit.md)
- [git log reference](../reference/git-log.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/git-basics/)
