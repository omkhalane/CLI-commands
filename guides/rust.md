# Rust and Cargo

Create, build, test and format Rust projects.

**Topic:** Development · **Level:** Beginner

## Overview

Install a Rust toolchain and Cargo using official instructions.

## Before you begin

Install a Rust toolchain and Cargo using official instructions.

## Command reference

```text
cargo new hello-cli
```

Create a binary package.

```text
cargo check
```

Check compilation without producing a final executable.

```text
cargo run
```

Build and run the package.

```text
cargo test
```

Run tests.

```text
cargo fmt --check
```

Check formatting with rustfmt.

```text
cargo clippy
```

Run Clippy lints.

```text
cargo build --release
```

Build an optimized release artifact.

## Examples

Create a binary package. Check compilation without producing a final executable. Build and run the package.

```text
cargo new hello-cli
cd hello-cli
cargo check
cargo test
```

## Troubleshooting

Cargo builds can run dependency build scripts. Review unfamiliar crates and preserve Cargo.lock for executable projects.

## Safety and portability

Cargo builds can run dependency build scripts. Review unfamiliar crates and preserve Cargo.lock for executable projects.

## See also

- [Official documentation](https://doc.rust-lang.org/cargo/commands/)
- [Python and pip command line](python.md)
- [Node.js and npm commands](node.md)
- [Windows PowerShell essentials](powershell.md)
- [SQLite command-line database](sqlite.md)


[Web article](https://omkhalane.github.io/CLI-commands/guides/rust/)
