# SSH and secure file transfer

Connect to remote servers, configure keys and transfer files with OpenSSH.

**Topic:** DevOps · **Level:** Intermediate

## Overview

SSH authenticates the remote host and then the user. Public-key authentication uses a private key to prove possession without sending the private key.

## Before you begin

Only connect to hosts and accounts you are permitted to use.

## Command reference

```text
ssh-keygen -t ed25519 -C "work-key"
```

Generate a key pair; use a passphrase and avoid overwriting existing keys.

```text
ssh user@host
```

Open a remote shell; replace user and host.

```text
ssh -p 2222 user@host
```

Connect on a custom SSH port.

```text
ssh-add ~/.ssh/id_ed25519
```

Add an existing private key to the running agent.

```text
scp notes.txt user@host:~/
```

Copy a local file to the remote home directory.

```text
rsync -av --dry-run project/ user@host:~/project/
```

Preview synchronization; requires rsync at both ends.

## Examples

Check the remote host fingerprint through a trusted channel, then connect with the intended user. Use verbose diagnostics for connection failures.

```text
ssh -V
ssh-keygen -lf ~/.ssh/id_ed25519.pub
```

## Troubleshooting

Permission denied may indicate a wrong username, key, server configuration or permissions. Host-key changes require verification, not deletion of trust records by default.

## Safety and portability

Verify new host fingerprints through a trusted channel. Keep private keys private; do not bypass host-key verification or enable agent forwarding unnecessarily.

## See also

- [Official documentation](https://www.openssh.com/manual.html)
- [Docker containers and images](docker.md)
- [Kubernetes kubectl essentials](kubernetes.md)
- [Reading and troubleshooting logs](logs.md)
- [Docker Compose applications](containers-compose.md)
- [ssh reference](../reference/ssh.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/ssh/)
