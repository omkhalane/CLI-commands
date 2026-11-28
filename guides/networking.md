# Networking and HTTP commands

Diagnose DNS, network interfaces, ports and HTTP requests.

**Topic:** Linux · **Level:** Intermediate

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
ip route
dig example.com
curl -I https://example.com
```

## Safety and troubleshooting

Do not disable TLS verification to solve certificate problems. Never paste credentials into URLs or public logs.

## Official reference

- https://curl.se/docs/manpage.html

## Related guides

- [Linux files and directories](linux-files.md)
- [Linux permissions and ownership](permissions.md)
- [Linux processes, services and disk usage](processes.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/networking/)
