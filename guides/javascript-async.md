# JavaScript promises and async functions

Compose asynchronous operations and handle rejections.

**Topic:** JavaScript · **Level:** Intermediate

## Overview

A promise eventually fulfills or rejects. Await pauses the surrounding async function.

## Before you begin

A promise eventually fulfills or rejects. Await pauses the surrounding async function.

## Command reference

```text
Promise.resolve(42).then(console.log);
```

Attach a fulfillment handler.

```text
async function run(){console.log(await Promise.resolve('ready'));}
await run();
```

Await a promise.

```text
console.log(await Promise.all([Promise.resolve(1),Promise.resolve(2)]));
```

Wait for all fulfillments.

```text
console.log(await Promise.allSettled([Promise.resolve('ok'),Promise.reject('failed')]));
```

Inspect every outcome.

## Examples

Attach a fulfillment handler. Await a promise.

```text
const results = await Promise.all([Promise.resolve(2),Promise.resolve(3)]);
console.log(results.reduce((a,b)=>a+b,0));
```

## Troubleshooting

Promise.all does not cancel other tasks when one rejects.

## Safety and portability

Promise.all does not cancel other tasks when one rejects.

## See also

- [Official documentation](https://tc39.es/ecma262/)
- [JavaScript language fundamentals](javascript-basics.md)
- [JavaScript functions and closures](javascript-functions.md)
- [JavaScript arrays and collections](javascript-arrays.md)
- [JavaScript objects and classes](javascript-objects.md)
- [Promise.all() reference](../reference/js-promise-all.md)

[Web article](https://omkhalane.is-a.dev/CLI-commands/guides/javascript-async/)
