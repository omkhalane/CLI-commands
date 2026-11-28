# Terminal fundamentals

Learn the command line, paths, quoting, help and command exit status.

**Topic:** Shell · **Level:** Beginner

## Overview

A terminal is the interface, while the shell is the interpreter. When you enter a line, the shell parses words and expansions, resolves the command, starts the program or runs a built-in, and exposes its exit status.

## Before you begin

Start in a disposable directory. Commands are interpreted by your shell; examples use Bash on Linux unless stated otherwise.

## Command reference

```text
pwd
```

Print the current working directory.

```text
ls -lah
```

List hidden files with human-readable sizes.

```text
cd "$HOME"
```

Move to your home directory; quote paths containing spaces.

```text
command -v git
```

Find how the shell resolves a command.

```text
man ls
```

Open the local manual; press q to exit.

```text
printf '%s\n' "$?"
```

Inspect the preceding command's exit status: zero usually means success.

## Examples

In a fresh directory, compare pwd with ls. The first prints your location; the second lists its entries. Use man or --help before copying an unfamiliar example.

```text
mkdir -p ~/cli-practice
cd ~/cli-practice
printf '%s\n' 'Hello terminal' > hello.txt
cat hello.txt
```

## Troubleshooting

If a command cannot be found, inspect command -v and PATH. If it exists but will not run, inspect permissions and whether the required interpreter is installed.

## Safety and portability

A shell expands variables, globs and substitutions before running commands. Quote variable expansions unless splitting is intentional. Redirection with > overwrites files.

## See also

- [Official documentation](https://www.gnu.org/software/bash/manual/)
- [Bash scripting and pipelines](bash.md)
- [Text processing with grep, sed, awk and jq](text-tools.md)
- [Command-line troubleshooting workflow](troubleshooting.md)
- [Shell quoting and expansion](shell-expansion.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/terminal/)
