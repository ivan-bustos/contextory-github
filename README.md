# Contextory GitHub

Read open and closed issues and their comments from one GitHub repository.
Pull requests are skipped and nothing is written back to GitHub. This connector
has no command of its own; you run the Contextory CLI.

## Install and run

Use Node.js 24 or newer. Get the two matching private alpha tarballs and place
them in a new workspace. From that workspace:

```sh
npm install --save-exact --ignore-scripts ./contextory-0.1.0-alpha.1.tgz ./contextory-github-0.1.0-alpha.1.tgz
```

Then follow the [Contextory GitHub quickstart](https://github.com/ivan-bustos/contextory#github-alpha-start-here)
to create `contextory.config.json`, set up your read-only GitHub token, import
issues to `knowledge/`, resume an interrupted run, or convert to OKF.

The GitHub token belongs in the environment as `CONTEXTORY_GITHUB_TOKEN`, not in
Git or the configuration file. Use a fine-grained token scoped to the one
repository with **Issues: Read**; GitHub includes read access to metadata. With
`provider.credentialReference: "env:NAME"` in the configuration, the connector
instead reads `NAME_TOKEN` and does not fall back to the default.

## Import details

Issue Markdown is retained after local, pattern-based redaction. To expose
acceptance criteria as a separate field, add a Markdown heading named
`Acceptance criteria` or `Criterios de aceptación` above the criteria. Issue and
comment URLs are retained; cross-issue references stay as Markdown. Attachments,
sub-issues and Projects boards are not imported. Another `start` checks for
new or changed issues and comments without rewriting unchanged JSON. It does
not infer deletions from missing items.

See [package compatibility and source builds](https://github.com/ivan-bustos/contextory/blob/main/docs/connector-packages.md)
if you need to build both packages yourself. No public npm install is required.
