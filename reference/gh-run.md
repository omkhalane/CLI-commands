# gh run

Inspect and manage Actions workflow runs.

## Syntax

```text
gh run COMMAND [FLAGS]
```

## Description

GitHub CLI with repository access.

## Options and arguments

- `list` — List workflow runs.
- `view` — Inspect a run.
- `watch` — Watch live status.
- `download` — Download artifacts.
- `rerun` — Rerun a workflow.

## Examples

```text
gh run list --limit 5
```

Inspect recent runs.

```text
gh run view RUN_ID --log-failed
```

Read failed step logs.

## Behavior and caveats

Run IDs are not job IDs. Review logs before retrying, and treat artifacts from untrusted code cautiously.

## See also

- [Official documentation](https://cli.github.com/manual/gh_run)
- [GitHub Actions debugging](../guides/github-actions.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/gh-run/)
