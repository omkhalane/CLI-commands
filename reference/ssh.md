# ssh

Open a secure remote session.

## Syntax

```text
ssh [OPTIONS] [USER@]HOST [COMMAND]
```

## Description

OpenSSH client and authorized remote account.

## Options and arguments

- `-p PORT` — Connect to custom port.
- `-i FILE` — Choose identity file.
- `-v` — Print diagnostic information.
- `-N` — Do not execute a remote command.

## Examples

```text
ssh user@host
```

Connect interactively.

```text
ssh -p 2222 user@host
```

Use an alternate port.

## Behavior and caveats

Verify the server host key through a trusted channel. Do not disable host-key verification.

## See also

- [Official documentation](https://man.openbsd.org/ssh)
- [SSH and secure file transfer](../guides/ssh.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/ssh/)
