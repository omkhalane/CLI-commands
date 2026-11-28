# JavaScript objects and classes

Use properties, destructuring, prototypes and classes.

**Topic:** JavaScript · **Level:** Intermediate

## Overview

Objects associate keys with values; class methods live on prototypes.

## Before you begin

Objects associate keys with values; class methods live on prototypes.

## Command reference

```text
const user={name:'Ada',active:true};
console.log(user.name);
```

Read a named property.

```text
const {name}={name:'Ada'};
console.log(name);
```

Destructure a property.

```text
class Counter { #n=0; increment(){return ++this.#n;} }
console.log(new Counter().increment());
```

Define a private field and method.

## Examples

Read a named property. Destructure a property.

```text
const defaults={theme:'light',size:14};
console.log({...defaults,theme:'dark'});
```

## Troubleshooting

Avoid merging arbitrary input into privileged objects.

## Safety and portability

Avoid merging arbitrary input into privileged objects.

## See also

- [Official documentation](https://tc39.es/ecma262/)
- [JavaScript language fundamentals](javascript-basics.md)
- [JavaScript functions and closures](javascript-functions.md)
- [JavaScript arrays and collections](javascript-arrays.md)
- [JavaScript promises and async functions](javascript-async.md)


[Web article](https://omkhalane.is-a.dev/CLI-commands/guides/javascript-objects/)
