<p align="center"><img src="docs/assets/logo.svg" width="72" alt="CLI Commands logo"></p>

<h1 align="center">CLI Commands</h1>
<p align="center">A practical command-line reference for developers, students and system administrators.</p>

<p align="center"><a href="https://omkhalane.github.io/CLI-commands/">Documentation website</a> · <a href="#guide-library">Browse guides</a> · <a href="CONTRIBUTING.md">Contribute</a></p>

## Overview

A growing, searchable reference for Linux, Git, GitHub CLI, shell scripting, DevOps and developer tooling. The library includes **22 guides and 169 command examples**, with prerequisites, workflows, safety notes and links to official documentation.

## Guide library

### Shell

- [Terminal fundamentals](guides/terminal.md) — Learn the command line, paths, quoting, help and command exit status.
- [Bash scripting and pipelines](guides/bash.md) — Write small Bash scripts with variables, loops, pipes and error handling.
- [Text processing with grep, sed, awk and jq](guides/text-tools.md) — Search logs, transform text and extract structured JSON data.
- [Command-line troubleshooting workflow](guides/troubleshooting.md) — Diagnose command not found, permissions, failed builds and network errors systematically.

### Linux

- [Linux files and directories](guides/linux-files.md) — Navigate, inspect, copy, move, find and remove files on Linux.
- [Linux permissions and ownership](guides/permissions.md) — Understand chmod, chown, groups and least-privilege file access.
- [Linux processes, services and disk usage](guides/processes.md) — Inspect running processes, system resources and systemd services.
- [Networking and HTTP commands](guides/networking.md) — Diagnose DNS, network interfaces, ports and HTTP requests.
- [Linux package management](guides/packages.md) — Install and inspect packages using APT, DNF and Pacman.
- [Archives and compression](guides/archives.md) — Create and inspect tar, gzip and ZIP archives safely.

### Git

- [Git basics and commits](guides/git-basics.md) — Learn git init, status, add, commit, diff and log with a local workflow.
- [Git branches, merges and remotes](guides/git-branches.md) — Create branches, synchronize remotes and resolve merge conflicts.
- [Git undo, reset and recovery](guides/git-recovery.md) — Unstage files, undo published commits and recover local history safely.

### GitHub

- [GitHub CLI authentication and repositories](guides/github-cli.md) — Install and authenticate gh, clone repositories and inspect GitHub projects.
- [GitHub issues, pull requests and Actions](guides/github-workflows.md) — Manage issues, PRs, CI workflows and releases from the terminal.

### DevOps

- [SSH and secure file transfer](guides/ssh.md) — Connect to remote servers, configure keys and transfer files with OpenSSH.
- [Docker containers and images](guides/docker.md) — Run containers, inspect logs, build images and use Docker Compose.
- [Kubernetes kubectl essentials](guides/kubernetes.md) — Inspect contexts, workloads, logs and rollout status using kubectl.

### Development

- [Python and pip command line](guides/python.md) — Create isolated Python environments, install dependencies and run scripts.
- [Node.js and npm commands](guides/node.md) — Work with package.json, npm dependencies, scripts and reproducible installs.
- [Windows PowerShell essentials](guides/powershell.md) — Navigate files and use object pipelines with PowerShell.
- [SQLite command-line database](guides/sqlite.md) — Inspect a local SQLite database, create tables and export query results.

## Documentation website

The static site includes full-text command search, category filtering, keyboard search shortcut, copy buttons, light/dark themes, mobile layouts and individually addressable article pages. It requires no API keys, database or external runtime dependencies.

### Local preview

```sh
git clone https://github.com/omkhalane/CLI-commands.git
cd CLI-commands
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8000/ in your browser.

### Build and check

Node.js 20+ is recommended. Edit `content/guides.json`, then run:

```sh
node scripts/build.mjs
node scripts/build.mjs --check
```

The build generates Markdown guides and the HTML website from one source. GitHub Pages can publish the `docs/` directory on `main`, or use the included Pages workflow with source set to GitHub Actions.

## Repository layout

```text
content/          Canonical article data
guides/           Generated Markdown documentation
docs/             Generated static website and assets
scripts/          Build and validation script
linux/            Original Linux notes (legacy)
github/           Original Git notes (legacy)
gh_cli/           Original GitHub CLI notes (legacy)
```

The original text notes are preserved for historical reference, but may contain outdated syntax or inaccuracies. Prefer the corrected guides above. Commands may vary by OS, shell and tool version. Review destructive operations before running them.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for article structure, command review and build instructions. Report corrections through [GitHub Issues](https://github.com/omkhalane/CLI-commands/issues).
