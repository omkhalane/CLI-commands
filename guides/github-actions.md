# GitHub Actions debugging

Inspect CI failures and download workflow artifacts with gh.

**Topic:** GitHub · **Level:** Intermediate

## Overview

Authenticate with gh and select a repository where you have access.

## Before you begin

Authenticate with gh and select a repository where you have access.

## Command reference

```text
gh workflow list
```

List repository workflows.

```text
gh run list --limit 10
```

Inspect recent runs.

```text
gh run view RUN_ID
```

Show jobs and result for a run.

```text
gh run view RUN_ID --log-failed
```

Read failed step logs.

```text
gh run download RUN_ID -D artifacts
```

Download run artifacts to a directory.

```text
gh run rerun RUN_ID --failed
```

Rerun failed jobs if authorized.

## Examples

List repository workflows. Inspect recent runs. Show jobs and result for a run.

```text
gh workflow list
gh run list --limit 5
gh run view RUN_ID --log-failed
```

## Troubleshooting

Inspect logs before rerunning. Redact secrets and do not execute untrusted artifacts.

## Safety and portability

Inspect logs before rerunning. Redact secrets and do not execute untrusted artifacts.

## See also

- [Official documentation](https://cli.github.com/manual/gh_run)
- [GitHub CLI authentication and repositories](github-cli.md)
- [GitHub issues, pull requests and Actions](github-workflows.md)
- [gh run reference](../reference/gh-run.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/github-actions/)
