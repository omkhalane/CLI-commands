# git status

Show working tree and index state.

## Syntax

```text
git status [OPTIONS]
```

## Description

Git repository required.

## Options and arguments

- `-s` — Short output.
- `-b` — Show branch information in short format.
- `--porcelain=v1` — Stable machine-oriented format.

## Examples

```text
git status -sb
```

Inspect branch and changes.

```text
git status --porcelain=v1
```

Use stable output for scripts.

## Behavior and caveats

Status does not stage or commit changes. Check ignored files separately when diagnosing missing files.

## See also

- [Official documentation](https://git-scm.com/docs/git-status)
- [Git basics and commits](../guides/git-basics.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/git-status/)
