# npm ci

Install a locked dependency tree for automated environments.

## Syntax

```text
npm ci [OPTIONS]
```

## Description

Node/npm and a matching package-lock.json.

## Options and arguments

- `--ignore-scripts` — Do not execute package lifecycle scripts.
- `--omit=dev` — Omit dev dependencies from installation on disk.

## Examples

```text
npm ci
```

Install the locked dependency tree.

```text
npm ci --ignore-scripts
```

Install without lifecycle scripts; some projects need scripts to function.

## Behavior and caveats

Removes existing node_modules before installation. Fails if package.json and the lockfile disagree.

## See also

- [Official documentation](https://docs.npmjs.com/cli/commands/npm-ci)
- [Node.js and npm commands](../guides/node.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/npm-ci/)
