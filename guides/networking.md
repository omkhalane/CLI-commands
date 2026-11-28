# Networking and HTTP commands

Diagnose DNS, network interfaces, ports and HTTP requests.

**Topic:** Linux · **Level:** Intermediate

## Overview

Troubleshoot in layers: local interface, routing, DNS resolution, transport connection, TLS, then HTTP response. A success at one layer does not guarantee the next layer works.

## Before you begin

Use these diagnostic commands on systems and endpoints you are authorized to access.

## Command reference

```text
ip addr
```

Inspect local network addresses on Linux.

```text
ip route
```

Display routing information.

```text
ping -c 4 example.com
```

Test ICMP reachability; blocked ICMP does not prove a host is down.

```text
dig example.com
```

Query DNS (requires dig).

```text
curl -I https://example.com
```

Request HTTP response headers.

```text
curl --fail --location https://example.com -o page.html
```

Download a response, following redirects and failing on HTTP errors.

```text
ss -tuln
```

List listening TCP and UDP sockets on Linux.

## Examples

Compare dig with curl: the first tests DNS, while the second tests an actual request. Inspect listening sockets using ss to determine whether a local service is bound to the intended interface.

```text
ip route
dig example.com
curl -I https://example.com
```

## Troubleshooting

A DNS failure differs from a connection timeout or a 403 response. Preserve the exact error and avoid changing firewall settings as a first response.

## Safety and portability

Do not disable TLS verification to solve certificate problems. Never paste credentials into URLs or public logs.

## See also

- [Official documentation](https://curl.se/docs/manpage.html)
- [Linux files and directories](linux-files.md)
- [Linux permissions and ownership](permissions.md)
- [Linux processes, services and disk usage](processes.md)
- [Linux package management](packages.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/networking/)
