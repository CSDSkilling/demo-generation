# Cowork plugin prereleases

The workflow in `.github/workflows/cowork-prerelease.yml` checks pushes to
`main` and `dev-*` branches. It compares the before and after commits and
builds only when the net change includes `mtt-class-copilotskillingkit-dev/`.
For a newly created branch, it compares against its merge base with the default
branch. A comparison failure fails the workflow rather than assuming no change.
The workflow must exist on each branch that should publish.

Each qualifying workflow run builds the complete skill folder, validates its
entry point, required companions, local Markdown links, archive contents, and
manifest against Microsoft's schema, and publishes a GitHub prerelease.
The tag is `cowork-v1.0.<run-number>` and the manifest version is
`1.0.<run-number>`. The app ID remains stable. Assets include
`cowork-plugin.zip`, `release-info.json`, and `SHA256SUMS.txt`. Release info
records the source commit and schema digest. Prereleases are not selected by
GitHub's `/releases/latest` link.

The publisher creates a tag and draft, verifies uploaded asset hashes, then
publishes. A rerun verifies an already published release or resumes a matching
draft; it never replaces published assets. If an existing draft has incorrect
assets, fix the draft explicitly or start a new qualifying run. Builds on
different branches use distinct run numbers and do not cancel one another.

## Local validation

From the repository root, use Node.js 22 or later, npm, Git, and network access
to Microsoft's manifest schema.

```text
npm --prefix build ci --ignore-scripts
npm --prefix build test
npm --prefix build run package:cowork -- 1.0.0
```

Outputs are written to `build/dist/`. Local builds record a null source commit and
are not published. See `build/plugin/INSTALL.md` or the copy in the ZIP for Cowork
installation. CI validation does not establish that the plugin installs or
works in a particular Cowork tenant; test installation and skill discovery in
a new conversation.
