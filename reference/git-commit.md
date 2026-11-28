# git commit

Record staged changes in repository history.

## Syntax

```text
git commit [OPTIONS]
```

## Description

Git repository with configured author identity.

## Options and arguments

- `-m MESSAGE` — Specify commit message.
- `-a` — Stage modified and deleted tracked files first.
- `--amend` — Replace the last commit.
- `-s` — Add a Signed-off-by trailer.

## Examples

```text
git commit -m 'Document setup'
```

Record staged changes.

```text
git commit --amend --no-edit
```

Replace the previous commit using its existing message.

## Behavior and caveats

Amending changes commit identity. A sign-off is not a cryptographic signature or a review approval.

## See also

- [Official documentation](https://git-scm.com/docs/git-commit)
- [Git basics and commits](../guides/git-basics.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/git-commit/)
