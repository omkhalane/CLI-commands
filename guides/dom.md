# DOM and events

Select elements and respond to user interactions.

**Topic:** Web · **Level:** Intermediate

## Overview

The DOM represents the document as a tree of objects.

## Before you begin

The DOM represents the document as a tree of objects.

## Command reference

```text
<button id="count">0</button>
```

Provide an interactive control.

```text
document.querySelector('button')
```

Select a button.

```text
document.querySelector('h1').textContent = 'Updated';
```

Update text safely.

## Examples

Provide an interactive control. Select a button.

```text
<button id="counter">0</button>
<script>let count=0;document.querySelector('#counter').addEventListener('click',e=>e.currentTarget.textContent=++count);</script>
```

## Troubleshooting

Prefer textContent for untrusted input. Preserve keyboard accessibility.

## Safety and portability

Prefer textContent for untrusted input. Preserve keyboard accessibility.

## See also

- [Official documentation](https://dom.spec.whatwg.org/)
- [HTML document structure](html-basics.md)
- [CSS selectors and cascade](css-basics.md)
- [CSS Flexbox and Grid](css-layout.md)
- [HTTP requests and responses](http.md)


[Web article](https://omkhalane.is-a.dev/CLI-commands/guides/dom/)
