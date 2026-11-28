# macOS terminal and Homebrew

Navigate macOS and manage developer packages with Homebrew.

**Topic:** Development · **Level:** Beginner

## Overview

Use macOS Terminal and install Homebrew from its official website if needed.

## Before you begin

Use macOS Terminal and install Homebrew from its official website if needed.

## Command reference

```text
sw_vers
```

Inspect macOS version.

```text
uname -m
```

Inspect processor architecture.

```text
xcode-select -p
```

Print the active developer tools path.

```text
brew search ripgrep
```

Find a Homebrew formula.

```text
brew info ripgrep
```

Inspect formula details.

```text
brew install ripgrep
```

Install ripgrep.

```text
brew outdated
```

List outdated packages.

## Examples

Inspect macOS version. Inspect processor architecture. Print the active developer tools path.

```text
sw_vers
uname -m
brew --version
```

## Troubleshooting

macOS includes BSD variants of common tools; GNU flags may differ. Do not assume Linux-specific commands exist.

## Safety and portability

macOS includes BSD variants of common tools; GNU flags may differ. Do not assume Linux-specific commands exist.

## See also

- [Official documentation](https://docs.brew.sh/Manpage)
- [Python and pip command line](python.md)
- [Node.js and npm commands](node.md)
- [Windows PowerShell essentials](powershell.md)
- [SQLite command-line database](sqlite.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/macos/)
