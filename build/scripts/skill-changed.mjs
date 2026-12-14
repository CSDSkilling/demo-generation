import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { appendFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const skill = "mtt-class-copilotskillingkit-dev";

export function skillChanged({ before, after, defaultBranch, cwd = process.cwd() }) {
  assert.match(before ?? "", /^[0-9a-f]{40}$/, "Missing or invalid push before SHA");
  assert.match(after ?? "", /^[0-9a-f]{40}$/, "Missing or invalid push after SHA");
  assert.match(defaultBranch ?? "", /^[A-Za-z0-9._/-]+$/, "Invalid default branch");
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  let base = before;
  if (/^0{40}$/.test(before)) {
    base = git("merge-base", after, `refs/remotes/origin/${defaultBranch}`);
  } else {
    try {
      git("cat-file", "-e", `${before}^{commit}`);
    } catch {
      git("fetch", "--no-tags", "origin", before);
      git("cat-file", "-e", `${before}^{commit}`);
    }
  }
  return git("diff", "--name-only", "--no-renames", base, after, "--", skill).length > 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const changed = skillChanged({
      before: process.env.PUSH_BEFORE,
      after: process.env.GITHUB_SHA,
      defaultBranch: process.env.DEFAULT_BRANCH
    });
    assert.ok(process.env.GITHUB_OUTPUT, "GITHUB_OUTPUT is required");
    await appendFile(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
    console.log(`Skill folder changed: ${changed}`);
  } catch (error) {
    console.error("Could not compare push commits:", error);
    process.exitCode = 1;
  }
}
