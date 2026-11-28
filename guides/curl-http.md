# HTTP requests with curl

Inspect HTTP status, send JSON and diagnose response headers.

**Topic:** Linux · **Level:** Intermediate

## Overview

Examples use public endpoints or localhost; replace placeholder endpoints with services you own.

## Before you begin

Examples use public endpoints or localhost; replace placeholder endpoints with services you own.

## Command reference

```text
curl -I https://example.com
```

Request response headers with HEAD.

```text
curl -sS -o /dev/null -w '%{http_code}\n' https://example.com
```

Print HTTP status without response body.

```text
curl --fail --show-error --location https://example.com
```

Fail on HTTP error and follow redirects.

```text
curl --max-time 10 https://example.com
```

Set an overall operation timeout.

```text
curl -H 'Content-Type: application/json' -d '{"name":"demo"}' http://localhost:8000/api
```

Send JSON using POST to a local service.

## Examples

Request response headers with HEAD. Print HTTP status without response body. Fail on HTTP error and follow redirects.

```text
curl -I https://example.com
curl -sS -o /dev/null -w '%{http_code}\n' https://example.com
```

## Troubleshooting

HTTP error responses do not always produce a failing curl exit status without --fail. Never disable certificate verification in production.

## Safety and portability

HTTP error responses do not always produce a failing curl exit status without --fail. Never disable certificate verification in production.

## See also

- [Official documentation](https://curl.se/docs/manpage.html)
- [Linux files and directories](linux-files.md)
- [Linux permissions and ownership](permissions.md)
- [Linux processes, services and disk usage](processes.md)
- [Networking and HTTP commands](networking.md)
- [curl reference](../reference/curl.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/curl-http/)
