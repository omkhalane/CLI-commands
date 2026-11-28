# Standard streams, redirection and pipes

Connect standard input, output and error to files or other commands.

**Topic:** Shell · **Level:** Beginner

## Overview

File descriptors 0, 1 and 2 normally refer to stdin, stdout and stderr.

## Before you begin

File descriptors 0, 1 and 2 normally refer to stdin, stdout and stderr.

## Command reference

```text
printf '%s\n' hello > output.txt
```

Redirect output, truncating the destination.

```text
printf '%s\n' world >> output.txt
```

Append without truncating.

```text
wc -l < output.txt
```

Read standard input from a file.

```text
ls missing 2> errors.txt
```

Capture standard error separately.

```text
ls missing > combined.txt 2>&1
```

Send both output streams to one file.

```text
sort output.txt | uniq
```

Connect the output of sort to uniq.

## Examples

Redirect output, truncating the destination. Append without truncating. Read standard input from a file.

```text
printf '%s\n' beta alpha beta > sample.txt
sort sample.txt | uniq -c
wc -l < sample.txt
```

## Troubleshooting

Redirections are evaluated left to right. Never redirect a command's output to the same input file unless the tool explicitly supports safe in-place updates.

## Safety and portability

Redirections are evaluated left to right. Never redirect a command's output to the same input file unless the tool explicitly supports safe in-place updates.

## See also

- [Official documentation](https://www.gnu.org/software/bash/manual/html_node/Redirections.html)
- [Terminal fundamentals](terminal.md)
- [Bash scripting and pipelines](bash.md)
- [Text processing with grep, sed, awk and jq](text-tools.md)
- [Command-line troubleshooting workflow](troubleshooting.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/streams/)
