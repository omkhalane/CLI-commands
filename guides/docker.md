# Docker containers and images

Run containers, inspect logs, build images and use Docker Compose.

**Topic:** DevOps · **Level:** Intermediate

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
docker version
docker run --rm hello-world
docker ps -a
```

## Safety and troubleshooting

Docker socket access is effectively privileged. Avoid untrusted images, privileged containers and broad host mounts. Volume removal can destroy persistent data.

## Official reference

- https://docs.docker.com/reference/cli/docker/

## Related guides

- [SSH and secure file transfer](ssh.md)
- [Kubernetes kubectl essentials](kubernetes.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/docker/)
