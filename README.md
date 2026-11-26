# contextory-github

Independent read-only github connector for [Contextory](https://github.com/ivan-bustos/contextory), using connector API 1.
Requires Node.js 24 and a compatible local Contextory package. Nothing is published to npm.

1. Build and pack Contextory from the matching split branch.
2. In this checkout, run `npm install --ignore-scripts --no-package-lock /absolute/path/to/contextory-0.0.0.tgz`.
3. Run `npm test` and `npm pack --ignore-scripts`.
4. Install core and this connector together from the two tarballs. Use Contextory's CLI and configuration; this package has no CLI or local checkpoint of its own.

See the core branch’s `docs/connector-packages.md` for install, integration tests, and migration.
