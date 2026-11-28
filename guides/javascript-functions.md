# JavaScript functions and closures

Define functions, use callbacks and retain lexical bindings.

**Topic:** JavaScript · **Level:** Intermediate

## Overview

Functions are values; closures retain access to their lexical environment.

## Before you begin

Functions are values; closures retain access to their lexical environment.

## Command reference

```text
function add(a,b) { return a+b; }
console.log(add(2,3));
```

Declare and invoke a function.

```text
const double = n => n*2;
console.log(double(4));
```

Create an arrow function.

```text
function counter(){let n=0;return ()=>++n;}
const next=counter();console.log(next(),next());
```

Retain a private binding.

## Examples

Declare and invoke a function. Create an arrow function.

```text
const multiply = factor => value => factor * value;
const triple = multiply(3);
console.log(triple(7));
```

## Troubleshooting

Arrow functions do not have their own this or arguments.

## Safety and portability

Arrow functions do not have their own this or arguments.

## See also

- [Official documentation](https://tc39.es/ecma262/)
- [JavaScript language fundamentals](javascript-basics.md)
- [JavaScript arrays and collections](javascript-arrays.md)
- [JavaScript objects and classes](javascript-objects.md)
- [JavaScript promises and async functions](javascript-async.md)


[Web article](https://omkhalane.is-a.dev/CLI-commands/guides/javascript-functions/)
