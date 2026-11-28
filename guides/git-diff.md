# Git diffs and inspection

Inspect changes between the working tree, index, commits and branches.

**Topic:** Git · **Level:** Intermediate

## Overview

Work inside a repository. Git diff shows different comparisons depending on its arguments.

## Before you begin

Work inside a repository. Git diff shows different comparisons depending on its arguments.

## Command reference

```text
git diff
```

Compare working tree with index.

```text
git diff --cached
```

Compare index with HEAD.

```text
git diff HEAD
```

Compare tracked working files with HEAD.

```text
git show --stat HEAD
```

Inspect the latest commit summary.

```text
git log --graph --oneline --all
```

Visualize reachable commit history.

```text
git blame -- notes.txt
```

Show the last modifying commit for each line of a tracked file.

## Examples

Compare working tree with index. Compare index with HEAD. Compare tracked working files with HEAD.

```text
git status -sb
git diff
git diff --cached
git log --oneline -5
```

## Troubleshooting

Diffs and logs may contain confidential information. git blame identifies a change, not the person responsible for a defect.

## Safety and portability

Diffs and logs may contain confidential information. git blame identifies a change, not the person responsible for a defect.

## See also

- [Official documentation](https://git-scm.com/docs/git-diff)
- [Git basics and commits](git-basics.md)
- [Git branches, merges and remotes](git-branches.md)
- [Git undo, reset and recovery](git-recovery.md)
- [Git rebase, conflicts and stashing](git-rebase.md)
- [git diff reference](../reference/git-diff.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/git-diff/)
