# JavaScript arrays and collections

Transform, filter and aggregate collections.

**Topic:** JavaScript · **Level:** Beginner

## Overview

Array methods can return a new array or mutate the original; check which behavior applies.

## Before you begin

Array methods can return a new array or mutate the original; check which behavior applies.

## Command reference

```text
console.log([1,2,3].map(n=>n*2));
```

Transform values.

```text
console.log([1,2,3,4].filter(n=>n%2===0));
```

Select matching values.

```text
console.log([10,20,30].reduce((a,b)=>a+b,0));
```

Aggregate using an initial value.

```text
console.log(new Set(['a','b','a']).size);
```

Count distinct values.

## Examples

Transform values. Select matching values.

```text
const items=[{name:'Keyboard',price:45},{name:'Mouse',price:20}];
console.log(items.filter(x=>x.price>25).map(x=>x.name));
```

## Troubleshooting

Spread copies are shallow; sort mutates the input array.

## Safety and portability

Spread copies are shallow; sort mutates the input array.

## See also

- [Official documentation](https://tc39.es/ecma262/)
- [JavaScript language fundamentals](javascript-basics.md)
- [JavaScript functions and closures](javascript-functions.md)
- [JavaScript objects and classes](javascript-objects.md)
- [JavaScript promises and async functions](javascript-async.md)
- [Array.prototype.map() reference](../reference/js-array-map.md)

[Web article](https://omkhalane.is-a.dev/CLI-commands/guides/javascript-arrays/)
