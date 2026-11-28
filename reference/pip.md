# python -m pip

Manage Python packages for a selected interpreter.

## Syntax

```text
python -m pip COMMAND [OPTIONS]
```

## Description

Python with pip; use a virtual environment.

## Options and arguments

- `install` — Install requirements.
- `list` — List installed packages.
- `show PACKAGE` — Inspect installed metadata.
- `check` — Check dependency consistency.

## Examples

```text
python -m pip install -r requirements.txt
```

Install project dependencies.

```text
python -m pip check
```

Check installed dependency compatibility.

## Behavior and caveats

Use an isolated environment. Do not install arbitrary packages with elevated privileges.

## See also

- [Official documentation](https://pip.pypa.io/en/stable/cli/)
- [Python and pip command line](../guides/python.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/pip/)
