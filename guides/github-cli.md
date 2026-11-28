# GitHub CLI authentication and repositories

Install and authenticate gh, clone repositories and inspect GitHub projects.

**Topic:** GitHub · **Level:** Beginner

## Overview

GitHub CLI communicates with GitHub's API and can invoke Git for repository operations. Authentication grants scoped access to an account; Git identity is separate.

## Before you begin

Install the official GitHub CLI and use gh auth login. GitHub CLI authenticates API requests with a token; SSH can be selected for Git transport.

## Command reference

```text
gh --version
```

Check the CLI version.

```text
gh auth login
```

Start interactive authentication.

```text
gh auth status
```

Inspect authenticated accounts without printing tokens.

```text
gh repo clone OWNER/REPO
```

Clone a repository you can access.

```text
gh repo view --web
```

Open the current repository in your browser.

```text
gh repo list OWNER --limit 20
```

List repositories belonging to an owner.

```text
gh repo create
```

Interactively create a repository.

```text
gh api user --jq .login
```

Print the authenticated account login.

## Examples

Run gh auth status, then list repositories and inspect the selected repository before opening issues or pull requests.

```text
gh auth status
gh repo list --limit 10
gh api user --jq .login
```

## Troubleshooting

If authorization fails, verify the selected account, repository access and organization SSO requirements without printing tokens.

## Safety and portability

Choose appropriate token scopes; never share tokens or gh auth token output. Repository deletion is irreversible in many cases; use the web confirmation flow only after verifying ownership.

## See also

- [Official documentation](https://cli.github.com/manual/)
- [GitHub issues, pull requests and Actions](github-workflows.md)
- [GitHub Actions debugging](github-actions.md)
- [gh auth reference](../reference/gh-auth.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/github-cli/)
