# Docker Compose applications

Understand multi-container services, networks and persistent volumes.

**Topic:** DevOps · **Level:** Intermediate

## Overview

Install Docker with the Compose plugin and use a reviewed compose.yaml.

## Before you begin

Install Docker with the Compose plugin and use a reviewed compose.yaml.

## Command reference

```text
docker compose config
```

Render and validate resolved configuration.

```text
docker compose up -d
```

Start services in the background.

```text
docker compose ps
```

Inspect service state.

```text
docker compose logs --tail 50
```

Read recent service logs.

```text
docker compose exec SERVICE sh
```

Open a shell in a running service that provides sh.

```text
docker compose stop
```

Stop services without removing containers.

```text
docker compose down
```

Remove project containers and networks, retaining named volumes by default.

## Examples

Render and validate resolved configuration. Start services in the background. Inspect service state.

```text
docker compose config
docker compose up -d
docker compose ps
docker compose logs --tail 50
```

## Troubleshooting

Inspect resolved config privately because it may contain secrets. Do not use down -v unless volume deletion is intentional.

## Safety and portability

Inspect resolved config privately because it may contain secrets. Do not use down -v unless volume deletion is intentional.

## See also

- [Official documentation](https://docs.docker.com/reference/cli/docker/compose/)
- [SSH and secure file transfer](ssh.md)
- [Docker containers and images](docker.md)
- [Kubernetes kubectl essentials](kubernetes.md)
- [Reading and troubleshooting logs](logs.md)
- [docker compose reference](../reference/docker-compose.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/containers-compose/)
