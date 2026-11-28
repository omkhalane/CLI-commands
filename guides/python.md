# Python and pip command line

Create isolated Python environments, install dependencies and run scripts.

**Topic:** Development · **Level:** Beginner

## Overview

A Python virtual environment isolates installed packages from other projects. Invoking python -m pip binds pip to the chosen interpreter.

## Before you begin

Examples use Python 3 and Bash. On Windows, activate with .venv\Scripts\Activate.ps1 in PowerShell.

## Command reference

```text
python3 --version
```

Check the Python version.

```text
python3 -m venv .venv
```

Create an isolated virtual environment.

```text
source .venv/bin/activate
```

Activate the environment in Bash.

```text
python -m pip install -r requirements.txt
```

Install declared project dependencies.

```text
python -m pip list
```

List installed packages.

```text
python -m unittest discover
```

Run standard-library unit tests.

```text
python -m http.server 8000 --bind 127.0.0.1
```

Serve the current directory locally for development.

```text
deactivate
```

Leave the virtual environment.

## Examples

Create a virtual environment, activate it, verify python version and install project requirements. Keep the dependency manifest in version control.

```text
python3 -m venv .venv
source .venv/bin/activate
python --version
deactivate
```

## Troubleshooting

If imports fail despite installing a package, compare the interpreter used for installation and execution.

## Safety and portability

Install packages from trusted sources and pin dependencies for reproducibility. The development HTTP server is not a production server; serve only a dedicated public directory.

## See also

- [Official documentation](https://docs.python.org/3/tutorial/venv.html)
- [Node.js and npm commands](node.md)
- [Windows PowerShell essentials](powershell.md)
- [SQLite command-line database](sqlite.md)
- [Make and task automation](make.md)
- [python -m pip reference](../reference/pip.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/python/)
