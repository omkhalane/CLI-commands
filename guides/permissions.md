# Linux permissions and ownership

Understand chmod, chown, groups and least-privilege file access.

**Topic:** Linux · **Level:** Intermediate

## Overview

Permissions consist of read (4), write (2), and execute (1) bits for owner, group, and others. For directories, read lists names, write changes entries, and execute permits traversal.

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

## Examples

A mode of 640 gives the owner read/write and the group read-only access. A mode of 750 on a directory gives the owner full access and the group read/traverse access.

```text
touch private.txt
chmod 600 private.txt
ls -l private.txt
```

## Troubleshooting

Permission denied can be caused by a parent directory, ownership, ACLs, or mandatory access controls. Inspect the path rather than blindly granting write access.

## Safety and portability

Avoid chmod 777 as a troubleshooting shortcut. Changing ownership or permissions can expose data or break services.

## See also

- [Official documentation](https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html)
- [Linux files and directories](linux-files.md)
- [Linux processes, services and disk usage](processes.md)
- [Networking and HTTP commands](networking.md)
- [Linux package management](packages.md)
- [chmod reference](../reference/chmod.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/permissions/)
