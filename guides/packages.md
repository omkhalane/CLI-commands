# Linux package management

Install and inspect packages using APT, DNF and Pacman.

**Topic:** Linux · **Level:** Beginner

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
apt search ripgrep
apt show ripgrep
```

## Safety and troubleshooting

Do not mix package managers or install random scripts with root privileges. Review upgrades and package removals before approving.

## Official reference

- https://manpages.debian.org/apt

## Related guides

- [Linux files and directories](linux-files.md)
- [Linux permissions and ownership](permissions.md)
- [Linux processes, services and disk usage](processes.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/packages/)
