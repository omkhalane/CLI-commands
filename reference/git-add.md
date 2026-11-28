# git add

Stage content for the next commit.

## Syntax

```text
git add [OPTIONS] [PATHSPEC...]
```

## Description

Git repository required.

## Options and arguments

- `-p` — Interactively select hunks.
- `-u` — Update tracked files.
- `-A` — Stage additions, modifications and removals.
- `-n` — Dry run.

## Examples

```text
git add -p
```

Review and stage selected changes.

```text
git add -- notes.txt
```

Stage a named file.

## Behavior and caveats

Review git diff --cached after staging. Never stage secrets simply because they are inside the repository.

## See also

- [Official documentation](https://git-scm.com/docs/git-add)
- [Git basics and commits](../guides/git-basics.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/git-add/)
