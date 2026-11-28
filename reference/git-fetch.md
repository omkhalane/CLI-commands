# git fetch

Download objects and update remote-tracking refs.

## Syntax

```text
git fetch [OPTIONS] [REMOTE]
```

## Description

Git repository with a configured remote.

## Options and arguments

- `--prune` — Remove stale remote-tracking refs.
- `--all` — Fetch from configured remotes.
- `--tags` — Fetch tags.

## Examples

```text
git fetch --prune origin
```

Refresh refs.

```text
git fetch origin
```

Fetch without merging into the current branch.

## Behavior and caveats

Fetching does not normally update your checked-out files. Inspect differences before integrating.

## See also

- [Official documentation](https://git-scm.com/docs/git-fetch)
- [Git branches, merges and remotes](../guides/git-branches.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/git-fetch/)
