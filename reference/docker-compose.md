# docker compose

Manage a multi-service Compose project.

## Syntax

```text
docker compose [OPTIONS] COMMAND
```

## Description

Docker with Compose plugin and a reviewed compose.yaml.

## Options and arguments

- `config` — Render configuration.
- `up -d` — Start services detached.
- `ps` — List project containers.
- `logs` — Read service output.
- `down` — Remove containers and networks.

## Examples

```text
docker compose config
```

Validate configuration.

```text
docker compose ps
```

Inspect status.

## Behavior and caveats

down -v removes volumes; avoid it unless you intend to delete their data.

## See also

- [Official documentation](https://docs.docker.com/reference/cli/docker/compose/)
- [Docker Compose applications](../guides/containers-compose.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/docker-compose/)
