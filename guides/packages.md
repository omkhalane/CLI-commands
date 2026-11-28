# Linux package management

Install and inspect packages using APT, DNF and Pacman.

**Topic:** Linux · **Level:** Beginner

## Overview

A package manager maintains package metadata, dependency relationships, and installed files. Updating indexes is not the same as upgrading installed software.

## Before you begin

Choose the package manager for your distribution. Installation changes the system and usually requires administrator privileges.

## Command reference

```text
apt search ripgrep
```

Search Debian/Ubuntu packages.

```text
sudo apt update
```

Refresh APT package indexes.

```text
sudo apt install ripgrep
```

Install ripgrep on Debian/Ubuntu.

```text
dnf info ripgrep
```

Inspect Fedora package information.

```text
sudo dnf install ripgrep
```

Install on Fedora.

```text
pacman -Ss ripgrep
```

Search Arch Linux packages.

```text
sudo pacman -Syu ripgrep
```

Perform a full upgrade and install on Arch; review the transaction.

## Examples

Search and inspect a package before installing it. Check the distribution documentation for the supported update procedure.

```text
apt search ripgrep
apt show ripgrep
```

## Troubleshooting

If installation fails, inspect the exact dependency or repository error. Avoid mixing incompatible package repositories.

## Safety and portability

Do not mix package managers or install random scripts with root privileges. Review upgrades and package removals before approving.

## See also

- [Official documentation](https://manpages.debian.org/apt)
- [Linux files and directories](linux-files.md)
- [Linux permissions and ownership](permissions.md)
- [Linux processes, services and disk usage](processes.md)
- [Networking and HTTP commands](networking.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/packages/)
