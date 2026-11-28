# Array.prototype.map()

Transform each array element into a new array.

## Syntax

```text
array.map(callbackFn[, thisArg])
```

## Description

Modern JavaScript runtimes.

## Options and arguments

- `callbackFn` — Called with element, index and array.
- `thisArg` — Optional callback this value.

## Examples

```text
console.log([1,2,3].map(x=>x*2));
```

Create [2,4,6].

## Behavior and caveats

Does not mutate the input itself; callback side effects may still mutate objects.

## See also

- [Official documentation](https://tc39.es/ecma262/#sec-array.prototype.map)
- [JavaScript arrays and collections](../guides/javascript-arrays.md)

[Web article](https://omkhalane.is-a.dev/CLI-commands/reference/js-array-map/)
