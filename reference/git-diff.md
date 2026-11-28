# git diff

Compare changes between Git states.

## Syntax

```text
git diff [OPTIONS] [COMMIT...] [-- PATH...]
```

## Description

Git repository required.

## Options and arguments

- `--cached` — Compare staged changes against HEAD by default.
- `--stat` — Summarize changed files.
- `--name-only` — Show changed path names.
- `--check` — Report whitespace errors and conflict markers.

## Examples

```text
git diff --cached
```

Review staged changes.

```text
git diff HEAD -- notes.txt
```

Inspect tracked changes for one file.

## Behavior and caveats

Untracked files are not included in ordinary git diff output. Redact confidential diffs before sharing.

## See also

- [Official documentation](https://git-scm.com/docs/git-diff)
- [Git diffs and inspection](../guides/git-diff.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/git-diff/)
