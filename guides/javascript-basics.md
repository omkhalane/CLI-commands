# JavaScript language fundamentals

Learn variables, values, operators and control flow.

**Topic:** JavaScript · **Level:** Beginner

## Overview

ECMAScript defines the language; browser APIs are supplied by its host.

## Before you begin

ECMAScript defines the language; browser APIs are supplied by its host.

## Command reference

```text
const name = 'Developer';
console.log(`Hello, ${name}!`);
```

Declare a binding and interpolate a string.

```text
let count = 0;
count += 1;
console.log(count);
```

Update a mutable binding.

```text
for (const n of [1,2,3]) console.log(n);
```

Iterate over values.

```text
console.log(85 >= 60 ? 'Pass' : 'Retry');
```

Choose a value conditionally.

## Examples

Declare a binding and interpolate a string. Update a mutable binding.

```text
const prices = [12, 20, 8];
let total = 0;
for (const price of prices) total += price;
console.log(total);
```

## Troubleshooting

Prefer const when reassignment is unnecessary; avoid executing untrusted strings.

## Safety and portability

Prefer const when reassignment is unnecessary; avoid executing untrusted strings.

## See also

- [Official documentation](https://tc39.es/ecma262/)
- [JavaScript functions and closures](javascript-functions.md)
- [JavaScript arrays and collections](javascript-arrays.md)
- [JavaScript objects and classes](javascript-objects.md)
- [JavaScript promises and async functions](javascript-async.md)


[Web article](https://omkhalane.is-a.dev/CLI-commands/guides/javascript-basics/)
