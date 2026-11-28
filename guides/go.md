# Go command-line tooling

Initialize Go modules, format source, run tests and build binaries.

**Topic:** Development · **Level:** Beginner

## Overview

Install Go and work in a dedicated module directory.

## Before you begin

Install Go and work in a dedicated module directory.

## Command reference

```text
go version
```

Print toolchain version.

```text
go mod init example.com/demo
```

Initialize a new module.

```text
go fmt ./...
```

Format Go packages in the current module.

```text
go test ./...
```

Run package tests.

```text
go vet ./...
```

Report suspicious constructs.

```text
go build ./...
```

Compile packages.

```text
go mod tidy
```

Reconcile module requirements with source imports.

## Examples

Print toolchain version. Initialize a new module. Format Go packages in the current module.

```text
mkdir -p go-demo
cd go-demo
go mod init example.com/demo
go version
```

## Troubleshooting

go mod tidy modifies module files. Review changes and keep dependencies from trusted sources.

## Safety and portability

go mod tidy modifies module files. Review changes and keep dependencies from trusted sources.

## See also

- [Official documentation](https://go.dev/doc/cmd)
- [Python and pip command line](python.md)
- [Node.js and npm commands](node.md)
- [Windows PowerShell essentials](powershell.md)
- [SQLite command-line database](sqlite.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/go/)
