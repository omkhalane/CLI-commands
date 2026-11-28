# SQLite command-line database

Inspect a local SQLite database, create tables and export query results.

**Topic:** Development · **Level:** Beginner

## Overview

SQLite stores a database in a file. SQL statements operate on data; dot commands are interpreted by the sqlite3 shell rather than the SQL engine.

## Before you begin

Install the sqlite3 CLI. Use a throwaway database for practice.

## Command reference

```text
sqlite3 practice.db
```

Open or create a database.

```text
.tables
```

List tables inside the interactive SQLite shell.

```text
.schema
```

Show table definitions inside the shell.

```text
SELECT sqlite_version();
```

Display SQLite version inside the shell.

```text
.headers on
```

Enable column headers in the shell.

```text
.mode column
```

Display results in aligned columns.

```text
.quit
```

Exit the interactive shell.

```text
sqlite3 practice.db '.backup backup.db'
```

Create a database backup from the operating-system shell.

## Examples

Open a disposable database, create a table, insert a row and query it. Use .schema to verify structure.

```text
sqlite3 practice.db
CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT);
INSERT INTO notes(body) VALUES ('hello');
SELECT * FROM notes;
.quit
```

## Troubleshooting

A locked database can indicate another transaction. Avoid copying a live database file as a backup without considering journal or WAL files.

## Safety and portability

Back up valuable databases before destructive SQL. Parameterize queries in application code; never concatenate user input into SQL.

## See also

- [Official documentation](https://sqlite.org/cli.html)
- [Python and pip command line](python.md)
- [Node.js and npm commands](node.md)
- [Windows PowerShell essentials](powershell.md)
- [Make and task automation](make.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/sqlite/)
