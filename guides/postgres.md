# PostgreSQL psql reference

Connect to a PostgreSQL database and inspect schemas using psql.

**Topic:** Development · **Level:** Intermediate

## Overview

Use a local test database and valid credentials. Backslash commands run inside psql.

## Before you begin

Use a local test database and valid credentials. Backslash commands run inside psql.

## Command reference

```text
psql -d practice
```

Connect to a local practice database.

```text
\conninfo
```

Show the active connection.

```text
\dt
```

List visible tables.

```text
\d table_name
```

Describe a table.

```text
SELECT current_database();
```

Inspect the connected database.

```text
\timing on
```

Display statement execution time.

```text
\q
```

Exit the interactive shell.

## Examples

Connect to a local practice database. Show the active connection. List visible tables.

```text
psql -d practice
\conninfo
\dt
\q
```

## Troubleshooting

Verify the database and role before modifying data. Avoid putting passwords in shell command arguments.

## Safety and portability

Verify the database and role before modifying data. Avoid putting passwords in shell command arguments.

## See also

- [Official documentation](https://www.postgresql.org/docs/current/app-psql.html)
- [Python and pip command line](python.md)
- [Node.js and npm commands](node.md)
- [Windows PowerShell essentials](powershell.md)
- [SQLite command-line database](sqlite.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/postgres/)
