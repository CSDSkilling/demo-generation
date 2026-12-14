# Install the Cowork plugin

1. Download `cowork-plugin.zip` from a prerelease on the repository's Releases page.
2. In Cowork, open **Customize > Plugins > Add plugin**, choose the ZIP file, and
   complete the installation prompts. Tenant policy may restrict installation.
3. Confirm **MTT Skilling Kit** appears in the installed plugins list. Start a new
   conversation and invoke `/mtt-class-copilotskillingkit-dev`.
4. Verify the installed skill can read its modules, `assets/companies.csv`,
   `assets/names.csv`, and `references/cela-synthetic-data.md`.

Downloading or attaching a ZIP to a conversation is not proof of installation.
These are development prereleases; test upgrades and preserve any existing setup
before replacing it. The skill includes a dummy localization module.
