# CSS Flexbox and Grid

Create adaptable layouts with flexible rows and grid tracks.

**Topic:** Web · **Level:** Intermediate

## Overview

Flexbox is one-dimensional; grid manages rows and columns.

## Before you begin

Flexbox is one-dimensional; grid manages rows and columns.

## Command reference

```text
.row { display: flex; gap: 1rem; }
```

Lay items out in a row.

```text
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px; }
```

Create responsive grid columns.

```text
.center { display: grid; place-items: center; }
```

Center an item on both axes.

## Examples

Lay items out in a row. Create responsive grid columns.

```text
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px; }
.grid > div { padding: 24px; background: #dbeafe; }
```

## Troubleshooting

Preserve logical reading order and test small screens.

## Safety and portability

Preserve logical reading order and test small screens.

## See also

- [Official documentation](https://www.w3.org/TR/css-grid-2/)
- [HTML document structure](html-basics.md)
- [CSS selectors and cascade](css-basics.md)
- [DOM and events](dom.md)
- [HTTP requests and responses](http.md)


[Web article](https://omkhalane.is-a.dev/CLI-commands/guides/css-layout/)
