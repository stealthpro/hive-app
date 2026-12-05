# Hive 0.1.0

The first public preview of Hive — a native SSH config studio for macOS and
Linux.

## Downloads

| System | Architecture | Asset |
| --- | --- | --- |
| macOS | Apple Silicon (arm64) | `Hive-macos-aarch64.zip` |
| macOS | Intel (x86_64) | `Hive-macos-x86_64.zip` |
| Linux | x86_64 | `Hive-linux-x86_64.AppImage` / `Hive-linux-x86_64.deb` |
| Linux | arm64 | `Hive-linux-aarch64.AppImage` / `Hive-linux-aarch64.deb` |

`SHA256SUMS` covers every asset.

## Highlights

- Visual host editing with a preserved-formatting, line-based writer.
- 84 SSH options with Russian and English descriptions, syntax, defaults and
  examples.
- Include loading with source grouping, plus static and real OpenSSH
  validation through `ssh -G`.
- Raw CodeMirror 6 editor for comments, `Match` blocks and anything else.
- Exact-content save conflict detection, explicit overwrite, atomic writes and
  rotating backups.
- Russian/English UI and light/dark themes.

## First launch

The builds are **unsigned and not notarized**. On macOS, unzip and right-click
**Hive.app → Open** once. If macOS still blocks it, allow Hive in **System
Settings → Privacy & Security**. On Linux, `chmod +x` the AppImage, or install
the `.deb`:

```bash
sudo apt install ./Hive-linux-x86_64.deb
```

## Requirements

- macOS 11+ on Apple Silicon or Intel.
- A desktop Linux distribution with WebKitGTK 4.1 and GTK 3.
- The system OpenSSH client for the effective-config check and Connect.

## Known limitations

- `Match` blocks are preserved but only editable in the raw editor.
- A conditional `Include` inside `Host`/`Match` is not expanded in the host
  list; Hive shows a warning.
- Windows is a planned target, but no installer is published yet.
- No auto-update in 0.1.0.

See the [changelog](CHANGELOG.md) and the [documentation](https://github.com/stealthpro/hive-app#readme).
