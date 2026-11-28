# docker run

Create and start a container from an image.

## Syntax

```text
docker run [OPTIONS] IMAGE [COMMAND] [ARG...]
```

## Description

Docker engine available.

## Options and arguments

- `--rm` — Remove container after exit.
- `-it` — Interactive terminal.
- `-d` — Run detached.
- `-p HOST:CONTAINER` — Publish a port.
- `--name NAME` — Set container name.

## Examples

```text
docker run --rm hello-world
```

Run a test image.

```text
docker run --rm -p 127.0.0.1:8080:80 nginx
```

Expose nginx only on loopback.

## Behavior and caveats

Images may execute untrusted code. Avoid privileged mode and broad host mounts.

## See also

- [Official documentation](https://docs.docker.com/reference/cli/docker/container/run/)
- [Docker containers and images](../guides/docker.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/docker-run/)
