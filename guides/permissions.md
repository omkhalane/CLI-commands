# Linux permissions and ownership

Understand chmod, chown, groups and least-privilege file access.

**Topic:** Linux · **Level:** Intermediate

## Before you begin

Permissions apply to owner, group and others. Directory execute permission controls traversal.

## Command reference

```text
ls -ld .
```

Inspect directory permissions and ownership.

```text
id
```

Display your user and group identities.

```text
chmod 600 secrets.txt
```

Allow only the owner to read and write a private file.

```text
chmod 644 notes.txt
```

Owner can write; everyone can read.

```text
chmod u+x script.sh
```

Add execute permission for the owner.

```text
umask
```

Inspect the default permission mask.

```text
chown user:group file.txt
```

Change ownership; replace user and group with real names and use elevated privileges only if authorized.

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
touch private.txt
chmod 600 private.txt
ls -l private.txt
```

## Safety and troubleshooting

Avoid chmod 777 as a troubleshooting shortcut. Changing ownership or permissions can expose data or break services.

## Official reference

- https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html

## Related guides

- [Linux files and directories](linux-files.md)
- [Linux processes, services and disk usage](processes.md)
- [Networking and HTTP commands](networking.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/permissions/)
