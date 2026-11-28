# SSH and secure file transfer

Connect to remote servers, configure keys and transfer files with OpenSSH.

**Topic:** DevOps · **Level:** Intermediate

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
ssh -V
ssh-keygen -lf ~/.ssh/id_ed25519.pub
```

## Safety and troubleshooting

Verify new host fingerprints through a trusted channel. Keep private keys private; do not bypass host-key verification or enable agent forwarding unnecessarily.

## Official reference

- https://www.openssh.com/manual.html

## Related guides

- [Docker containers and images](docker.md)
- [Kubernetes kubectl essentials](kubernetes.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/ssh/)
