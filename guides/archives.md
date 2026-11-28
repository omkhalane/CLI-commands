# Archives and compression

Create and inspect tar, gzip and ZIP archives safely.

**Topic:** Linux · **Level:** Beginner

## Overview

An archive stores files and metadata together. Compression is separate: tar can pass its output through gzip or another compressor. ZIP combines both capabilities.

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

## Examples

Create a small archive, list it, extract into a separate folder, and compare expected file contents before deleting any source files.

```text
mkdir -p project
touch project/notes.txt
tar -czf backup.tar.gz project/
tar -tzf backup.tar.gz
```

## Troubleshooting

Unexpected extraction paths or links can be unsafe. Inspect the listing and use a dedicated directory.

## Safety and portability

Inspect untrusted archives for unexpected paths, symlinks and excessive size. Extract as an unprivileged user into an empty directory.

## See also

- [Official documentation](https://www.gnu.org/software/tar/manual/)
- [Linux files and directories](linux-files.md)
- [Linux permissions and ownership](permissions.md)
- [Linux processes, services and disk usage](processes.md)
- [Networking and HTTP commands](networking.md)
- [tar reference](../reference/tar.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/archives/)
