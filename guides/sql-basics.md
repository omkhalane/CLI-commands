# SQL queries and relational data

Select, filter, aggregate and join records.

**Topic:** Programming · **Level:** Beginner

## Overview

SQL describes the result you need. Engine-specific dialects vary.

## Before you begin

SQL describes the result you need. Engine-specific dialects vary.

## Command reference

```text
SELECT name, price FROM products WHERE price > 20;
```

Filter rows.

```text
SELECT category, COUNT(*) FROM products GROUP BY category;
```

Aggregate groups.

```text
SELECT p.name,c.name FROM products p JOIN categories c ON p.category_id=c.id;
```

Join related tables.

## Examples

Filter rows. Aggregate groups.

```text
CREATE TABLE products (name TEXT, price INTEGER);
INSERT INTO products VALUES ('Keyboard',45),('Mouse',20);
SELECT name,price FROM products WHERE price>20;
```

## Troubleshooting

Use bound parameters and practise on a disposable database.

## Safety and portability

Use bound parameters and practise on a disposable database.

## See also

- [Official documentation](https://www.sqlite.org/lang.html)
- [Python language essentials](python-language.md)


[Web article](https://omkhalane.is-a.dev/CLI-commands/guides/sql-basics/)
