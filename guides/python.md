# Python and pip command line

Create isolated Python environments, install dependencies and run scripts.

**Topic:** Development · **Level:** Beginner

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
python3 -m venv .venv
source .venv/bin/activate
python --version
deactivate
```

## Safety and troubleshooting

Install packages from trusted sources and pin dependencies for reproducibility. The development HTTP server is not a production server; serve only a dedicated public directory.

## Official reference

- https://docs.python.org/3/tutorial/venv.html

## Related guides

- [Node.js and npm commands](node.md)
- [Windows PowerShell essentials](powershell.md)
- [SQLite command-line database](sqlite.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/python/)
