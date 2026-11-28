# Windows PowerShell essentials

Navigate files and use object pipelines with PowerShell.

**Topic:** Development · **Level:** Beginner

## Before you begin

Examples target PowerShell 7 or Windows PowerShell where supported; some commands are Windows-specific.

## Command reference

```powershell
Get-Location
```

Print the current location.

```powershell
Get-ChildItem -Force
```

List files including hidden items.

```powershell
Set-Location $HOME
```

Move to the home directory.

```powershell
Get-Content .\notes.txt
```

Read a text file.

```powershell
Select-String -Path .\notes.txt -Pattern 'error'
```

Search text for a pattern.

```powershell
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5
```

Show processes sorted by CPU time.

```powershell
Get-Help Get-ChildItem -Examples
```

Read command examples.

```powershell
Remove-Item .\notes.txt -WhatIf
```

Preview deletion without removing the file.

## Practical workflow

Run each line in the stated environment, reviewing the output before continuing.

```powershell
Get-Location
Get-ChildItem
Get-Help Get-Process -Examples
```

## Safety and troubleshooting

Use -WhatIf when supported to preview changes. Do not bypass execution policy or run scripts from untrusted sources.

## Official reference

- https://learn.microsoft.com/powershell/

## Related guides

- [Python and pip command line](python.md)
- [Node.js and npm commands](node.md)
- [SQLite command-line database](sqlite.md)

[All guides](../README.md) · [Web article](https://omkhalane.github.io/CLI-commands/guides/powershell/)
