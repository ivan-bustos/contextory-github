# Contextory GitHub

Read open and closed issues and their comments from one GitHub repository.
Pull requests are skipped and nothing is written back to GitHub. This connector
has no command of its own; you run the Contextory CLI.

## Install and run

Use Node.js 24 or newer. In a new workspace, install Contextory and this
connector directly from the public npm registry:

```sh
npm init -y
npm install --save-exact contextory@latest contextory-github@latest --registry=https://registry.npmjs.org/
```

This installs the versions tagged `latest` and pins them in your workspace.
If npm reports a peer dependency conflict, use a connector release that supports
your Contextory version rather than forcing the install.

Create `contextory.config.json` with the repository you want to import:

```json
{
  "schemaVersion": 2,
  "provider": {
    "name": "github",
    "instance": "my-stories",
    "scope": { "kind": "repository", "value": "owner/repository" }
  },
  "downloadDirectory": "knowledge"
}
```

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

After exporting the token, run:

```sh
npm exec --offline -- contextory validate-config
npm exec --offline -- contextory start
```

Use `npm exec --offline -- contextory resume` to continue an interrupted run.
Keep generated knowledge and the `.contextory/` state out of version control
when working with private issues. Redaction is pattern-based: review the
output before sharing it.
