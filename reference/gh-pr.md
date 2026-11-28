# gh pr

Work with GitHub pull requests.

## Syntax

```text
gh pr COMMAND [FLAGS]
```

## Description

Authenticated GitHub CLI and repository access.

## Options and arguments

- `list` — List pull requests.
- `view` — Inspect a pull request.
- `create` — Open a pull request.
- `checks` — Inspect check status.
- `checkout` — Check out a PR locally.

## Examples

```text
gh pr list
```

List open PRs.

```text
gh pr checks 123
```

Review checks for PR 123.

## Behavior and caveats

Review untrusted PR code before running it locally. Merge only after required review and checks.

## See also

- [Official documentation](https://cli.github.com/manual/gh_pr)
- [GitHub issues, pull requests and Actions](../guides/github-workflows.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/gh-pr/)
