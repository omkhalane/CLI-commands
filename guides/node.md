# Node.js and npm commands

Work with package.json, npm dependencies, scripts and reproducible installs.

**Topic:** Development · **Level:** Beginner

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
npm ci
npm run
npm test
```

## Safety and troubleshooting

Dependencies and lifecycle scripts may execute code. Review unfamiliar packages and never apply npm audit fix --force blindly; it can introduce breaking changes.

## Official reference

- https://docs.npmjs.com/cli/

## Related guides

- [Python and pip command line](python.md)
- [Windows PowerShell essentials](powershell.md)
- [SQLite command-line database](sqlite.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/node/)
