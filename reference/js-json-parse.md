# JSON.parse()

Parse JSON text into a JavaScript value.

## Syntax

```text
JSON.parse(text[, reviver])
```

## Description

Modern JavaScript runtimes.

## Options and arguments

- `text` — JSON string.
- `reviver` — Optional transformation callback.

## Examples

```text
console.log(JSON.parse('{"name":"Ada"}'));
```

Parse a JSON object.

## Behavior and caveats

Invalid JSON throws SyntaxError. JSON parsing is not schema validation.

## See also

- [Official documentation](https://tc39.es/ecma262/#sec-json.parse)
- [JavaScript errors and debugging](../guides/javascript-errors.md)

[Web article](https://omkhalane.is-a.dev/CLI-commands/reference/js-json-parse/)
