# JavaScript errors and debugging

Handle exceptions and inspect failures.

**Topic:** JavaScript · **Level:** Intermediate

## Overview

A thrown exception interrupts normal control flow until caught.

## Before you begin

A thrown exception interrupts normal control flow until caught.

## Command reference

```text
try { JSON.parse('{invalid}'); } catch(e) { console.log(e.name); }
```

Catch invalid JSON.

```text
console.log(new Error('Example').message);
```

Inspect an error message.

```text
console.assert(2+2===4,'Arithmetic failed');
```

Assert an expectation.

## Examples

Catch invalid JSON. Inspect an error message.

```text
try {
  const config=JSON.parse('{"port":3000}');
  console.log(config.port);
} catch(e) { console.error(e.message); }
```

## Troubleshooting

Do not expose private stack traces in production.

## Safety and portability

Do not expose private stack traces in production.

## See also

- [Official documentation](https://tc39.es/ecma262/)
- [JavaScript language fundamentals](javascript-basics.md)
- [JavaScript functions and closures](javascript-functions.md)
- [JavaScript arrays and collections](javascript-arrays.md)
- [JavaScript objects and classes](javascript-objects.md)
- [JSON.parse() reference](../reference/js-json-parse.md)

[Web article](https://omkhalane.is-a.dev/CLI-commands/guides/javascript-errors/)
