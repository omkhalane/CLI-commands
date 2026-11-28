# curl

Transfer data using URLs.

## Syntax

```text
curl [OPTIONS] URL...
```

## Description

Options depend on curl version and compiled protocol support.

## Options and arguments

- `-I` — Request headers using HEAD for HTTP.
- `-L` — Follow redirects.
- `-f` — Fail on HTTP status errors.
- `-o FILE` — Write output to a file.
- `--max-time SECONDS` — Limit overall operation time.

## Examples

```text
curl -I https://example.com
```

Inspect headers.

```text
curl -fsSL https://example.com -o example.html
```

Download and fail on HTTP errors.

## Behavior and caveats

Without -f, a 404 can still yield exit code 0. Keep certificate verification enabled.

## See also

- [Official documentation](https://curl.se/docs/manpage.html)
- [HTTP requests with curl](../guides/curl-http.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/curl/)
