# Make and task automation

Define reproducible development tasks with Makefiles.

**Topic:** Development · **Level:** Intermediate

## Overview

Install GNU Make. Recipe lines normally require a leading tab.

## Before you begin

Install GNU Make. Recipe lines normally require a leading tab.

## Command reference

```text
make
```

Run the default target.

```text
make test
```

Run a named target.

```text
make -n test
```

Print most recipes without running them; recursive recipes may still execute.

```text
make -j4
```

Run up to four jobs in parallel.

```text
make -f Build.mk
```

Select an alternative makefile.

## Examples

Run the default target. Run a named target. Print most recipes without running them; recursive recipes may still execute.

```text
make --version
make -n
```

## Troubleshooting

Inspect Makefiles before executing recipes. Declare non-file tasks with .PHONY and ensure parallel targets have correct dependencies.

## Safety and portability

Inspect Makefiles before executing recipes. Declare non-file tasks with .PHONY and ensure parallel targets have correct dependencies.

## See also

- [Official documentation](https://www.gnu.org/software/make/manual/)
- [Python and pip command line](python.md)
- [Node.js and npm commands](node.md)
- [Windows PowerShell essentials](powershell.md)
- [SQLite command-line database](sqlite.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/make/)
