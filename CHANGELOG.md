# Changelog

All notable changes are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project uses
[Semantic Versioning](https://semver.org/).

## [0.1.0] — 2026-12-05

First public preview.

### Added

- Native macOS and Linux desktop app built with Tauri 2, React 19, TypeScript,
  and Rust.
- Visual host editor with add, edit, rename, duplicate, and delete actions.
- 84 SSH options with Russian and English descriptions, syntax, defaults,
  examples, and hints.
- Include loading with source grouping and missing-glob warnings.
- Static validation for values, key paths and permissions, duplicate options
  and aliases, wildcard shadowing, proxy conflicts, and macOS-only options.
- Real OpenSSH validation through `ssh -G`, with effective values and stderr.
- Raw CodeMirror editor with SSH highlighting and search.
- Atomic saves, exact-content conflict detection, explicit overwrite, and
  rotating backups.
- Russian/English UI, light/dark themes, keyboard shortcuts, command palette.
- English documentation and AI-agent instructions.

### Security

- Restrictive production CSP and IPC-only connections.
- Shell-quoted terminal commands; `Match exec` warning and explicit check.
- Bounded file reads and Include globbing; regular-file checks.
- Private backup directory and mode `0600` backups on Unix.

### Known limitations

- `Match` blocks are preserved but only editable in the raw editor.
- No Windows installer is published yet.
- Builds are unsigned and not notarized.
- No auto-update.

[0.1.0]: https://github.com/stealthpro/hive-app/releases/tag/v0.1.0
