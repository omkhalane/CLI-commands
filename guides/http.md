# HTTP requests and responses

Understand methods, status codes, headers and web APIs.

**Topic:** Web · **Level:** Intermediate

## Overview

HTTP uses request and response messages between clients and servers.

## Before you begin

HTTP uses request and response messages between clients and servers.

## Command reference

```text
GET /articles HTTP/1.1
Host: example.com
```

Illustrative request.

```text
HTTP/1.1 200 OK
Content-Type: application/json

{"ok":true}
```

Illustrative JSON response.

```text
curl -I https://example.com
```

Inspect response headers.

## Examples

Illustrative request. Illustrative JSON response.

```text
const response = new Response(JSON.stringify({ok:true}),{status:200});
console.log(response.status,response.ok);
console.log(await response.json());
```

## Troubleshooting

Fetch does not reject for ordinary HTTP errors; inspect response.ok. Do not bypass TLS or CORS.

## Safety and portability

Fetch does not reject for ordinary HTTP errors; inspect response.ok. Do not bypass TLS or CORS.

## See also

- [Official documentation](https://www.rfc-editor.org/rfc/rfc9110)
- [HTML document structure](html-basics.md)
- [CSS selectors and cascade](css-basics.md)
- [CSS Flexbox and Grid](css-layout.md)
- [DOM and events](dom.md)


[Web article](https://omkhalane.is-a.dev/CLI-commands/guides/http/)
