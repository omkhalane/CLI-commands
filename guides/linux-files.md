# Linux files and directories

Navigate, inspect, copy, move, find and remove files on Linux.

**Topic:** Linux · **Level:** Beginner

## Overview

Absolute paths start at /; relative paths are resolved from the current directory. Hidden files begin with a dot. File names are case-sensitive on typical Linux filesystems.

## Before you begin

Use a scratch directory when practising operations that change files.

## Command reference

```text
mkdir -p project/src
```

Create directories including missing parents.

```text
touch notes.txt
```

Create an empty file or update its timestamps.

```text
cp -i notes.txt backup.txt
```

Copy a file, prompting before overwrite.

```text
mv -i backup.txt archive.txt
```

Rename a file, prompting before overwrite.

```text
find . -type f -name '*.txt'
```

Find files recursively; quote the pattern.

```text
stat notes.txt
```

Show timestamps, permissions and other metadata.

```text
rm -i archive.txt
```

Prompt before deleting the file.

```text
du -sh .
```

Show total disk usage for this directory.

## Examples

Copy a file to a backup before editing it. Inspect the copy with ls or cmp, then rename it only after confirming its destination.

```text
mkdir -p practice
cd practice
touch notes.txt
cp -i notes.txt backup.txt
ls -lah
```

## Troubleshooting

A missing file error often means the working directory is wrong. Use pwd and ls before retrying. A directory may be nonempty even if ordinary ls shows nothing.

## Safety and portability

Deletion is normally permanent. Review the exact path; avoid recursive force deletion and never use it on unverified variables.

## See also

- [Official documentation](https://www.gnu.org/software/coreutils/manual/)
- [Linux permissions and ownership](permissions.md)
- [Linux processes, services and disk usage](processes.md)
- [Networking and HTTP commands](networking.md)
- [Linux package management](packages.md)
- [ls reference](../reference/ls.md)
- [find reference](../reference/find.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/linux-files/)
