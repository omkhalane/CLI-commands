# Archives and compression

Create and inspect tar, gzip and ZIP archives safely.

**Topic:** Linux · **Level:** Beginner

## Before you begin

Archiving combines files; compression reduces their size. A .tar.gz does both.

## Command reference

```text
tar -czf backup.tar.gz project/
```

Create a gzip-compressed tar archive.

```text
tar -tzf backup.tar.gz
```

List archive contents before extracting.

```text
mkdir -p restored
```

Prepare an extraction directory.

```text
tar -xzf backup.tar.gz -C restored
```

Extract into the dedicated directory.

```text
zip -r backup.zip project/
```

Create a ZIP archive (requires zip).

```text
unzip -l backup.zip
```

List ZIP archive contents.

```text
gzip -k notes.txt
```

Compress a file while retaining the original.

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```text
mkdir -p project
touch project/notes.txt
tar -czf backup.tar.gz project/
tar -tzf backup.tar.gz
```

## Safety and troubleshooting

Inspect untrusted archives for unexpected paths, symlinks and excessive size. Extract as an unprivileged user into an empty directory.

## Official reference

- https://www.gnu.org/software/tar/manual/

## Related guides

- [Linux files and directories](linux-files.md)
- [Linux permissions and ownership](permissions.md)
- [Linux processes, services and disk usage](processes.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/archives/)
