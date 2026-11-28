# GitHub issues, pull requests and Actions

Manage issues, PRs, CI workflows and releases from the terminal.

**Topic:** GitHub · **Level:** Intermediate

## Overview

Issues track work; pull requests propose changes; Actions runs automated jobs; releases package named versions. Each uses its own identifier.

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

## Examples

Inspect a pull request and its checks, then read workflow output before deciding whether to merge or rerun a job.

```text
gh pr list
gh run list --limit 5
gh workflow list
```

## Troubleshooting

A skipped check, a failed job, and a missing deployment are different states. Inspect the individual job logs instead of assuming a successful build means deployment succeeded.

## Safety and portability

Review code and CI before merging. Gists can contain sensitive data; secret gists are unlisted, not access-controlled. Do not run untrusted pull request code with privileged credentials.

## See also

- [Official documentation](https://cli.github.com/manual/gh)
- [GitHub CLI authentication and repositories](github-cli.md)
- [GitHub Actions debugging](github-actions.md)
- [gh pr reference](../reference/gh-pr.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/github-workflows/)
