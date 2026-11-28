<p align="center"><img src="docs/assets/logo.svg" width="70" alt="AutoDocs"></p>
<h1 align="center">AutoDocs</h1>
<p align="center">An open developer knowledge workspace for documentation, learning paths, coding practice and developer tools.</p>

[Documentation website](https://omkhalane.is-a.dev/CLI-commands/) · [Command reference](https://omkhalane.is-a.dev/CLI-commands/reference/) · [Learning paths](https://omkhalane.is-a.dev/CLI-commands/learn/) · [Glossary](https://omkhalane.is-a.dev/CLI-commands/glossary/)

## Platform capabilities

- [Documentation libraries](https://omkhalane.is-a.dev/CLI-commands/library/) and searchable guides.
- [Roadmaps](https://omkhalane.is-a.dev/CLI-commands/roadmaps/), [courses](https://omkhalane.is-a.dev/CLI-commands/courses/) and practice assessments.
- [Browser workspace](https://omkhalane.is-a.dev/CLI-commands/workspace/) and [playground](https://omkhalane.is-a.dev/CLI-commands/playground/) for trusted snippets.
- [Personal dashboard](https://omkhalane.is-a.dev/CLI-commands/dashboard/) with device-local data.
- [Platform status](https://omkhalane.is-a.dev/CLI-commands/status/) for capability limitations. Browser execution is not a security boundary for untrusted code.

## Documentation

Browse the [live documentation catalog](https://omkhalane.is-a.dev/CLI-commands/) for current coverage. The links below are a selection of the original reference material.

### Shell

- [Terminal fundamentals](guides/terminal.md)
- [Bash scripting and pipelines](guides/bash.md)
- [Text processing with grep, sed, awk and jq](guides/text-tools.md)
- [Command-line troubleshooting workflow](guides/troubleshooting.md)
- [Shell quoting and expansion](guides/shell-expansion.md)
- [Standard streams, redirection and pipes](guides/streams.md)
- [Environment variables and PATH](guides/environment.md)

### Linux

- [Linux files and directories](guides/linux-files.md)
- [Linux permissions and ownership](guides/permissions.md)
- [Linux processes, services and disk usage](guides/processes.md)
- [Networking and HTTP commands](guides/networking.md)
- [Linux package management](guides/packages.md)
- [Archives and compression](guides/archives.md)
- [HTTP requests with curl](guides/curl-http.md)

### Git

- [Git basics and commits](guides/git-basics.md)
- [Git branches, merges and remotes](guides/git-branches.md)
- [Git undo, reset and recovery](guides/git-recovery.md)
- [Git diffs and inspection](guides/git-diff.md)
- [Git rebase, conflicts and stashing](guides/git-rebase.md)

### GitHub

- [GitHub CLI authentication and repositories](guides/github-cli.md)
- [GitHub issues, pull requests and Actions](guides/github-workflows.md)
- [GitHub Actions debugging](guides/github-actions.md)

### DevOps

- [SSH and secure file transfer](guides/ssh.md)
- [Docker containers and images](guides/docker.md)
- [Kubernetes kubectl essentials](guides/kubernetes.md)
- [Reading and troubleshooting logs](guides/logs.md)
- [Docker Compose applications](guides/containers-compose.md)

### Development

- [Python and pip command line](guides/python.md)
- [Node.js and npm commands](guides/node.md)
- [Windows PowerShell essentials](guides/powershell.md)
- [SQLite command-line database](guides/sqlite.md)
- [Make and task automation](guides/make.md)
- [Rust and Cargo](guides/rust.md)
- [Go command-line tooling](guides/go.md)
- [PostgreSQL psql reference](guides/postgres.md)
- [macOS terminal and Homebrew](guides/macos.md)

### Web

- [HTML document structure](guides/html-basics.md)
- [CSS selectors and cascade](guides/css-basics.md)
- [CSS Flexbox and Grid](guides/css-layout.md)
- [DOM and events](guides/dom.md)
- [HTTP requests and responses](guides/http.md)

### JavaScript

- [JavaScript language fundamentals](guides/javascript-basics.md)
- [JavaScript functions and closures](guides/javascript-functions.md)
- [JavaScript arrays and collections](guides/javascript-arrays.md)
- [JavaScript objects and classes](guides/javascript-objects.md)
- [JavaScript promises and async functions](guides/javascript-async.md)
- [JavaScript errors and debugging](guides/javascript-errors.md)

### Programming

- [Python language essentials](guides/python-language.md)
- [SQL queries and relational data](guides/sql-basics.md)

## Command reference

- [ls](reference/ls.md)
- [find](reference/find.md)
- [chmod](reference/chmod.md)
- [grep](reference/grep.md)
- [sed](reference/sed.md)
- [awk](reference/awk.md)
- [jq](reference/jq.md)
- [curl](reference/curl.md)
- [tar](reference/tar.md)
- [git status](reference/git-status.md)
- [git add](reference/git-add.md)
- [git commit](reference/git-commit.md)
- [git diff](reference/git-diff.md)
- [git log](reference/git-log.md)
- [git switch](reference/git-switch.md)
- [git reset](reference/git-reset.md)
- [git revert](reference/git-revert.md)
- [git fetch](reference/git-fetch.md)
- [gh auth](reference/gh-auth.md)
- [gh pr](reference/gh-pr.md)
- [gh run](reference/gh-run.md)
- [ssh](reference/ssh.md)
- [docker run](reference/docker-run.md)
- [docker compose](reference/docker-compose.md)
- [kubectl get](reference/kubectl-get.md)
- [python -m pip](reference/pip.md)
- [npm ci](reference/npm-ci.md)
- [ps](reference/ps.md)
- [journalctl](reference/journalctl.md)
- [Array.prototype.map()](reference/js-array-map.md)
- [Promise.all()](reference/js-promise-all.md)
- [JSON.parse()](reference/js-json-parse.md)

## Local setup

```sh
npm ci
npm test
npm run audit
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8000/. Node.js 20+ is recommended. The static website requires no API keys. Build dependencies are installed with npm; optional cloud accounts, hosted AI and remote execution require separate infrastructure. GitHub Pages publishes the static docs directory via GitHub Actions after Pages is enabled.

## AI and crawler access

- [llms.txt](https://omkhalane.is-a.dev/CLI-commands/llms.txt)
- [Full corpus](https://omkhalane.is-a.dev/CLI-commands/llms-full.txt)
- [JSON catalog](https://omkhalane.is-a.dev/CLI-commands/api/v1/index.json)
- [AI access guide](https://omkhalane.is-a.dev/CLI-commands/agents/)

The build regenerates all website pages and machine-readable exports. Run the build before serving a local checkout.

## Contributing

Edit `content/library.json` and regenerate the website and Markdown. See [CONTRIBUTING.md](CONTRIBUTING.md). Original text notes remain as legacy material and may contain inaccuracies; prefer the maintained articles.

This is an independent project, not affiliated with Mozilla or MDN. Command behavior varies by platform and version; review commands before running them.
