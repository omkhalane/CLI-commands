# Linux files and directories

Navigate, inspect, copy, move, find and remove files on Linux.

**Topic:** Linux · **Level:** Beginner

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

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
mkdir -p practice
cd practice
touch notes.txt
cp -i notes.txt backup.txt
ls -lah
```

## Safety and troubleshooting

Deletion is normally permanent. Review the exact path; avoid recursive force deletion and never use it on unverified variables.

## Official reference

- https://www.gnu.org/software/coreutils/manual/

## Related guides

- [Linux permissions and ownership](permissions.md)
- [Linux processes, services and disk usage](processes.md)
- [Networking and HTTP commands](networking.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/linux-files/)
