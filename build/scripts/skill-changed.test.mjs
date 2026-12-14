import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { skillChanged } from "./skill-changed.mjs";

test("detects folder changes, unrelated changes, deletions, and new branches", async () => {
  const cwd = await mkdtemp(path.join(os.tmpdir(), "cowork-diff-test-"));
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  try {
    git("init", "-b", "main");
    git("config", "user.email", "test@example.invalid");
    git("config", "user.name", "Test");
    await mkdir(path.join(cwd, "mtt-class-copilotskillingkit-dev"));
    await writeFile(path.join(cwd, "mtt-class-copilotskillingkit-dev", "SKILL.md"), "first");
    git("add", ".");
    git("commit", "-m", "initial");
    const initial = git("rev-parse", "HEAD");
    git("update-ref", "refs/remotes/origin/main", initial);
    await writeFile(path.join(cwd, "unrelated.txt"), "other");
    git("add", ".");
    git("commit", "-m", "unrelated");
    const unrelated = git("rev-parse", "HEAD");
    const args = { defaultBranch: "main", cwd };
    assert.equal(skillChanged({ ...args, before: initial, after: unrelated }), false);
    assert.equal(skillChanged({ ...args, before: "0".repeat(40), after: unrelated }), false);
    await writeFile(path.join(cwd, "mtt-class-copilotskillingkit-dev", "SKILL.md"), "changed");
    git("add", ".");
    git("commit", "-m", "skill");
    const changed = git("rev-parse", "HEAD");
    assert.equal(skillChanged({ ...args, before: unrelated, after: changed }), true);
    assert.equal(skillChanged({ ...args, before: "0".repeat(40), after: changed }), true);
    git("rm", "mtt-class-copilotskillingkit-dev/SKILL.md");
    git("commit", "-m", "delete skill");
    assert.equal(skillChanged({ ...args, before: changed, after: git("rev-parse", "HEAD") }), true);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});
