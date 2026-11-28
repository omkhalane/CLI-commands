# GitHub issues, pull requests and Actions

Manage issues, PRs, CI workflows and releases from the terminal.

**Topic:** GitHub · **Level:** Intermediate

## Before you begin

Run from a GitHub repository clone after authenticating with gh.

## Command reference

```text
gh issue list
```

List open issues.

```text
gh issue create
```

Create an issue interactively.

```text
gh pr list
```

List open pull requests.

```text
gh pr create --fill
```

Create a PR using commit information.

```text
gh pr checks 123
```

Inspect checks for PR 123.

```text
gh pr checkout 123
```

Check out a PR locally.

```text
gh run list --limit 5
```

List recent Actions runs.

```text
gh run watch 123
```

Watch a run using its run ID.

```text
gh release list
```

List repository releases.

```text
gh gist list
```

List your gists.

```text
gh cache list
```

Inspect Actions caches.

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
gh pr list
gh run list --limit 5
gh workflow list
```

## Safety and troubleshooting

Review code and CI before merging. Gists can contain sensitive data; secret gists are unlisted, not access-controlled. Do not run untrusted pull request code with privileged credentials.

## Official reference

- https://cli.github.com/manual/gh

## Related guides

- [GitHub CLI authentication and repositories](github-cli.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/github-workflows/)
