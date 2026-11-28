# Node.js and npm commands

Work with package.json, npm dependencies, scripts and reproducible installs.

**Topic:** Development · **Level:** Beginner

## Overview

package.json describes a package and scripts; package-lock.json records a resolved dependency tree. npm ci is intended for reproducible installs when both agree.

## Before you begin

Install Node.js and npm. Run project commands in the directory containing package.json.

## Command reference

```text
node --version
```

Check Node.js version.

```text
npm --version
```

Check npm version.

```text
npm init -y
```

Initialize package.json with defaults.

```text
npm install
```

Install dependencies and update the lockfile if needed.

```text
npm ci
```

Install exactly from a compatible package-lock.json.

```text
npm run
```

List available package scripts.

```text
npm test
```

Run the project's configured test script.

```text
npm audit
```

Inspect known dependency advisories.

```text
npm outdated
```

Inspect available dependency updates.

## Examples

Use npm ci in a clean checkout, inspect available scripts and run tests. Review lockfile changes after dependency updates.

```text
npm ci
npm run
npm test
```

## Troubleshooting

If npm ci fails, check the lockfile and Node version. Do not replace the lockfile without understanding why it disagrees.

## Safety and portability

Dependencies and lifecycle scripts may execute code. Review unfamiliar packages and never apply npm audit fix --force blindly; it can introduce breaking changes.

## See also

- [Official documentation](https://docs.npmjs.com/cli/)
- [Python and pip command line](python.md)
- [Windows PowerShell essentials](powershell.md)
- [SQLite command-line database](sqlite.md)
- [Make and task automation](make.md)
- [npm ci reference](../reference/npm-ci.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/node/)
