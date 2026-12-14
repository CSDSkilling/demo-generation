import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

const repository = process.env.GITHUB_REPOSITORY;
const commit = process.env.GITHUB_SHA;
const runNumber = process.env.GITHUB_RUN_NUMBER;
const token = process.env.GH_TOKEN;
assert.match(repository ?? "", /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/, "Invalid repository");
assert.match(commit ?? "", /^[0-9a-f]{40}$/, "Invalid source commit");
assert.match(runNumber ?? "", /^[1-9]\d*$/, "Invalid workflow run number");
assert.ok(token, "GH_TOKEN is required");
const version = `1.0.${runNumber}`;
const tag = `cowork-v${version}`;
const api = `https://api.github.com/repos/${repository}`;
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "mtt-cowork-plugin-release"
};
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

async function request(url, options = {}, allow404 = false) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(60000),
    headers: {
      ...headers,
      ...(typeof options.body === "string" ? { "Content-Type": "application/json" } : {}),
      ...options.headers
    }
  });
  if (allow404 && response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
  return response;
}

async function json(url, options, allow404) {
  const response = await request(url, options, allow404);
  return response ? response.json() : null;
}

async function verifyAssets(release, expected) {
  assert.deepEqual(release.assets.map((asset) => asset.name).sort(), Object.keys(expected).sort(),
    "Release has missing or unexpected assets");
  for (const asset of release.assets) {
    const bytes = expected[asset.name];
    assert.equal(asset.size, bytes.length, `Incorrect asset size: ${asset.name}`);
    let digest = asset.digest;
    if (!digest) {
      const response = await request(`${api}/releases/assets/${asset.id}`, {
        headers: { Accept: "application/octet-stream" }
      });
      digest = `sha256:${sha256(Buffer.from(await response.arrayBuffer()))}`;
    }
    assert.equal(digest, `sha256:${sha256(bytes)}`, `Incorrect asset digest: ${asset.name}`);
  }
}

async function publish() {
  const names = ["cowork-plugin.zip", "release-info.json", "SHA256SUMS.txt"];
  const expected = Object.fromEntries(await Promise.all(names.map(async (name) =>
    [name, await readFile(path.join("dist", name))])));
  const info = JSON.parse(expected["release-info.json"]);
  assert.equal(info.version, version);
  assert.equal(info.sourceCommit, commit);
  assert.equal(info.repository, repository);
  assert.equal(expected["SHA256SUMS.txt"].toString(), `${sha256(expected["cowork-plugin.zip"])}  cowork-plugin.zip\n${sha256(expected["release-info.json"])}  release-info.json\n`);

  const refUrl = `${api}/git/ref/tags/${tag}`;
  let ref = await json(refUrl, {}, true);
  if (!ref) {
    ref = await json(`${api}/git/refs`, {
      method: "POST",
      body: JSON.stringify({ ref: `refs/tags/${tag}`, sha: commit })
    });
  }
  assert.equal(ref.object.type, "commit", "Release tag is not a lightweight commit tag");
  assert.equal(ref.object.sha, commit, "Release tag points to a different commit");

  let release;
  for (let page = 1; !release; page++) {
    const releases = await json(`${api}/releases?per_page=100&page=${page}`);
    release = releases.find((item) => item.tag_name === tag);
    if (releases.length < 100) break;
  }
  if (!release) {
    release = await json(`${api}/releases`, {
      method: "POST",
      body: JSON.stringify({
        tag_name: tag,
        name: `MTT Cowork plugin ${version}`,
        body: `Development prerelease built from commit ${commit}.\n\nDownload cowork-plugin.zip and follow INSTALL.md inside the archive.`,
        draft: true,
        prerelease: true
      })
    });
  }
  assert.equal(release.prerelease, true, "Existing release is not a prerelease");
  if (!release.draft) {
    await verifyAssets(release, expected);
    console.log(`Already published and verified: ${release.html_url}`);
    return;
  }
  for (const asset of release.assets) {
    assert.ok(expected[asset.name], `Unexpected draft asset: ${asset.name}`);
    await verifyAssets({ assets: [asset] }, { [asset.name]: expected[asset.name] });
  }
  for (const name of names.filter((name) => !release.assets.some((asset) => asset.name === name))) {
    await request(`https://uploads.github.com/repos/${repository}/releases/${release.id}/assets?name=${encodeURIComponent(name)}`, {
      method: "POST",
      headers: { "Content-Type": "application/octet-stream" },
      body: expected[name]
    });
  }
  release = await json(`${api}/releases/${release.id}`);
  await verifyAssets(release, expected);
  release = await json(`${api}/releases/${release.id}`, {
    method: "PATCH",
    body: JSON.stringify({ draft: false, prerelease: true, make_latest: "false" })
  });
  assert.equal(release.draft, false, "Release remains a draft");
  console.log(`Published ${release.html_url}`);
}

publish().catch((error) => { console.error(error); process.exitCode = 1; });
