import assert from "node:assert/strict";
import { test } from "node:test";
import { assemble, validateSkill } from "./package-cowork.mjs";

const options = {
  version: "1.0.42",
  repository: "rob-foulkrod/demo-generation",
  sourceCommit: "a".repeat(40)
};

test("package preserves skill files and points manifest to the bundled skill", async () => {
  const { files, manifest } = await assemble(options);
  assert.equal(manifest.version, options.version);
  assert.equal(manifest.developer.privacyUrl,
    `https://github.com/${options.repository}/blob/${options.sourceCommit}/build/docs/plugin-privacy.md`);
  assert.ok(files["skills/mtt-class-copilotskillingkit-dev/modules/skilling-kit-builder/kit-blueprint.md"]);
  assert.ok(files["skills/mtt-class-copilotskillingkit-dev/assets/cards/progress-panel.json"]);
});

test("rejects missing support files and broken local links", async () => {
  const { files } = await assemble(options);
  delete files["skills/mtt-class-copilotskillingkit-dev/assets/names.csv"];
  assert.throws(() => validateSkill(files), /Missing or empty skill file/);
  const valid = await assemble(options);
  valid.files["skills/mtt-class-copilotskillingkit-dev/SKILL.md"] = Buffer.concat([
    valid.files["skills/mtt-class-copilotskillingkit-dev/SKILL.md"],
    Buffer.from("\n[missing](missing-file.md)\n")
  ]);
  assert.throws(() => validateSkill(valid.files), /Missing local link/);
});

test("rejects invalid package versions and skill metadata", async () => {
  await assert.rejects(assemble({ ...options, version: "1.0.01" }), /Version must be numeric/);
  const { files } = await assemble(options);
  files["skills/mtt-class-copilotskillingkit-dev/SKILL.md"] = Buffer.from(
    "---\nname: wrong-name\ndescription: test\n---\n"
  );
  assert.throws(() => validateSkill(files), /Skill name must match/);
});
