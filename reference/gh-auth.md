# gh auth

Manage GitHub CLI authentication.

## Syntax

```text
gh auth COMMAND [FLAGS]
```

## Description

GitHub CLI installed.

## Options and arguments

- `login` — Authenticate interactively.
- `status` — Inspect authentication state.
- `logout` — Remove authentication for an account.
- `refresh` — Refresh credentials or scopes.

## Examples

```text
gh auth login
```

Start login.

```text
gh auth status
```

Verify current authentication.

## Behavior and caveats

Never publish gh auth token output. SSH Git transport and API authentication are separate.

## See also

- [Official documentation](https://cli.github.com/manual/gh_auth)
- [GitHub CLI authentication and repositories](../guides/github-cli.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/gh-auth/)
