# Contextory for GitHub Issues

Use this connector to save open and closed GitHub issues, their comments, and
acceptance criteria written in Markdown as local JSON. It skips pull requests
and never writes to GitHub. This package has no command of its own: you run
the [Contextory CLI](https://github.com/ivan-bustos/contextory).

## Install

Use Node.js 24 or newer. Get the Contextory and GitHub connector `.tgz` files or
[build them from the local checkouts](https://github.com/ivan-bustos/contextory/blob/main/docs/connector-packages.md#build-a-pair-of-tarballs).
These packages are not published to npm.

From your workspace folder, with both files in that folder:

```sh
npm install --save-exact --ignore-scripts ./contextory-0.0.0.tgz ./contextory-github-0.1.0.tgz
```

Install only this connector in that workspace. Use a separate workspace for Jira.

## Configure

Save this as `contextory.config.json`. Replace `your-org/your-repo` with the GitHub
owner and repository. Pick a short local label for `instance` and keep it the
same on later runs.

```json
{
  "schemaVersion": 2,
  "provider": {
    "name": "github",
    "instance": "product-stories",
    "scope": { "kind": "repository", "value": "your-org/your-repo" }
  },
  "downloadDirectory": "github-issues"
}
```

Set `CONTEXTORY_GITHUB_TOKEN` in the terminal that will run Contextory. Use a
fine-grained token restricted to the selected repository with **Issues: Read**
and **Metadata: Read**. Do not put the token in your JSON configuration or Git.
Contextory does not load `.env` files.

## Download and resume

```sh
npm exec --offline -- contextory validate-config
npm exec --offline -- contextory start
```

Validation does not contact GitHub. The download does, and writes JSON under
`github-issues/`. If interrupted, retry with
`npm exec --offline -- contextory resume --verbose`. To check for new or updated
issues and comments, run `start` again.

To include acceptance criteria in a dedicated field, use a Markdown heading
named `Acceptance criteria` or `Criterios de aceptación` and put the criteria below it.
