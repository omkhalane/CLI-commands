# Terminal fundamentals

Learn the command line, paths, quoting, help and command exit status.

**Topic:** Shell · **Level:** Beginner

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
mkdir -p ~/cli-practice
cd ~/cli-practice
printf '%s\n' 'Hello terminal' > hello.txt
cat hello.txt
```

## Safety and troubleshooting

A shell expands variables, globs and substitutions before running commands. Quote variable expansions unless splitting is intentional. Redirection with > overwrites files.

## Official reference

- https://www.gnu.org/software/bash/manual/

## Related guides

- [Bash scripting and pipelines](bash.md)
- [Text processing with grep, sed, awk and jq](text-tools.md)
- [Command-line troubleshooting workflow](troubleshooting.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/terminal/)
