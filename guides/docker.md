# Docker containers and images

Run containers, inspect logs, build images and use Docker Compose.

**Topic:** DevOps · **Level:** Intermediate

## Overview

An image is an immutable template; a container is an instance running or stopped. Networks connect containers, while volumes store persistent data separately from container filesystems.

## Before you begin

Install and start Docker. Examples assume a local Docker engine.

## Command reference

```text
docker version
```

Inspect client and server versions.

```text
docker run --rm hello-world
```

Run a test container and remove it when it exits.

```text
docker ps -a
```

List running and stopped containers.

```text
docker images
```

List local images.

```text
docker build -t my-app:local .
```

Build an image from the current Dockerfile.

```text
docker logs --tail 50 CONTAINER
```

Read recent container logs.

```text
docker compose config
```

Validate and render Compose configuration.

```text
docker compose up -d
```

Start Compose services in the background.

```text
docker compose down
```

Stop and remove Compose containers and networks.

## Examples

Run a disposable hello-world container, inspect its exit, and compare docker ps with docker ps -a.

```text
docker version
docker run --rm hello-world
docker ps -a
```

## Troubleshooting

If a container exits, read its logs and inspect its configuration. Restarting cannot fix an invalid image, missing dependency or misconfigured command.

## Safety and portability

Docker socket access is effectively privileged. Avoid untrusted images, privileged containers and broad host mounts. Volume removal can destroy persistent data.

## See also

- [Official documentation](https://docs.docker.com/reference/cli/docker/)
- [SSH and secure file transfer](ssh.md)
- [Kubernetes kubectl essentials](kubernetes.md)
- [Reading and troubleshooting logs](logs.md)
- [Docker Compose applications](containers-compose.md)
- [docker run reference](../reference/docker-run.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/docker/)
