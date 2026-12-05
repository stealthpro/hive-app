# Hive — public site and downloads

This repository hosts the public landing page and release binaries for
[Hive](https://github.com/stealthpro/hive), a native SSH config studio for macOS
and Linux.

- Live site: <https://stealthpro.github.io/hive-app/>
- Downloads: <https://github.com/stealthpro/hive-app/releases>
- Source: private repository, not mirrored here

The site is plain HTML, CSS, and JavaScript with no build step. Assets are
generated from synthetic demo data; do not add real hostnames, IPs, keys, or
personal configs.

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

Push to `main`. `.github/workflows/pages.yml` uploads the repository root as the
Pages artifact. Configure GitHub Pages to use **GitHub Actions** as its source.

## License

The site source is MIT. Hive, the Hive name, logo, and screenshots are
© 2026 Alex Veikin. See [LICENSE](LICENSE).
