# Windows PowerShell essentials

Navigate files and use object pipelines with PowerShell.

**Topic:** Development · **Level:** Beginner

## Overview

PowerShell pipelines pass objects rather than only text. Cmdlets generally use verb-noun naming and can expose parameter-specific help.

## Before you begin

Examples target PowerShell 7 or Windows PowerShell where supported; some commands are Windows-specific.

## Command reference

```text
Get-Location
```

Print the current location.

```text
Get-ChildItem -Force
```

List files including hidden items.

```text
Set-Location $HOME
```

Move to the home directory.

```text
Get-Content .\notes.txt
```

Read a text file.

```text
Select-String -Path .\notes.txt -Pattern 'error'
```

Search text for a pattern.

```text
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5
```

Show processes sorted by CPU time.

```text
Get-Help Get-ChildItem -Examples
```

Read command examples.

```text
Remove-Item .\notes.txt -WhatIf
```

Preview deletion without removing the file.

## Examples

Pipe Get-Process to Sort-Object and Select-Object to inspect structured process properties without parsing formatted output.

```text
Get-Location
Get-ChildItem
Get-Help Get-Process -Examples
```

## Troubleshooting

Aliases can differ from similarly named Unix commands. Use full cmdlet names in shared scripts and check platform-specific support.

## Safety and portability

Use -WhatIf when supported to preview changes. Do not bypass execution policy or run scripts from untrusted sources.

## See also

- [Official documentation](https://learn.microsoft.com/powershell/)
- [Python and pip command line](python.md)
- [Node.js and npm commands](node.md)
- [SQLite command-line database](sqlite.md)
- [Make and task automation](make.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/powershell/)
