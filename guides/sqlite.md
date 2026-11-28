# SQLite command-line database

Inspect a local SQLite database, create tables and export query results.

**Topic:** Development · **Level:** Beginner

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
sqlite3 practice.db
CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT);
INSERT INTO notes(body) VALUES ('hello');
SELECT * FROM notes;
.quit
```

## Safety and troubleshooting

Back up valuable databases before destructive SQL. Parameterize queries in application code; never concatenate user input into SQL.

## Official reference

- https://sqlite.org/cli.html

## Related guides

- [Python and pip command line](python.md)
- [Node.js and npm commands](node.md)
- [Windows PowerShell essentials](powershell.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/sqlite/)
