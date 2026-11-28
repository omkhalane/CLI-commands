# Promise.all()

Fulfill when every input fulfills or reject when any rejects.

## Syntax

```text
Promise.all(iterable)
```

## Description

Modern JavaScript runtimes.

## Options and arguments

- `iterable` — An iterable of promises or values.

## Examples

```text
console.log(await Promise.all([Promise.resolve(1),2]));
```

Receive values in input order.

## Behavior and caveats

Rejection does not cancel remaining operations.

## See also

- [Official documentation](https://tc39.es/ecma262/#sec-promise.all)
- [JavaScript promises and async functions](../guides/javascript-async.md)

[Web article](https://omkhalane.is-a.dev/CLI-commands/reference/js-promise-all/)
