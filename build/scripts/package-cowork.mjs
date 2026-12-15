import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { lstat, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import Ajv from "ajv-draft-04";
import addFormats from "ajv-formats";
import { unzipSync, zipSync } from "fflate";
import MarkdownIt from "markdown-it";
import { PNG } from "pngjs";
import { parseDocument } from "yaml";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const skill = "mtt-class-copilotskillingkit-dev";
const skillPath = `skills/${skill}`;
const schemaUrl = "https://developer.microsoft.com/json-schemas/teams/v1.28/MicrosoftTeams.schema.json";
const markdown = new MarkdownIt();
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");

function icon(size, outline) {
  const image = new PNG({ width: size, height: size });
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const border = x >= size * 0.25 && x < size * 0.75 &&
        y >= size * 0.2 && y < size * 0.8 &&
        (x < size * 0.31 || x >= size * 0.69 || y < size * 0.26 || y >= size * 0.74);
      const lines = x >= size * 0.37 && x < size * 0.63 &&
        ((y >= size * 0.38 && y < size * 0.44) || (y >= size * 0.56 && y < size * 0.62));
      image.data.set(border || lines ? [255, 255, 255, 255] :
        outline ? [0, 0, 0, 0] : [23, 107, 135, 255], (y * size + x) * 4);
    }
  }
  return PNG.sync.write(image);
}

async function collect(directory, prefix, files) {
  for (const name of (await readdir(directory)).sort()) {
    assert.match(name, /^[A-Za-z0-9_!][A-Za-z0-9_!. -]*$/, `Unsafe package name: ${name}`);
    assert.ok(!/[. ]$/.test(name) && !/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(name),
      `Unsafe package name: ${name}`);
    const source = path.join(directory, name);
    const destination = `${prefix}/${name}`;
    const stat = await lstat(source);
    if (stat.isDirectory()) await collect(source, destination, files);
    else {
      assert.ok(stat.isFile(), `Only regular files can be packaged: ${source}`);
      files[destination] = await readFile(source);
    }
  }
}

export function validateSkill(files) {
  const paths = Object.keys(files);
  assert.equal(new Set(paths.map((entry) => entry.toLowerCase())).size, paths.length, "Case-insensitive path collision");
  const entry = files[`${skillPath}/SKILL.md`];
  assert.ok(entry?.length, "Missing or empty skill entry point");
  const match = entry.toString("utf8").match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  assert.ok(match, "Missing skill frontmatter");
  const document = parseDocument(match[1]);
  assert.equal(document.errors.length, 0, `Invalid skill frontmatter: ${document.errors.join(", ")}`);
  const metadata = document.toJS();
  assert.equal(metadata?.name, skill, "Skill name must match its folder");
  assert.ok(typeof metadata.description === "string" && metadata.description.trim().length > 0 &&
    metadata.description.length <= 1024, "Skill description must be 1-1024 characters");
  const companions = paths.filter((entry) => entry.startsWith(`${skillPath}/`) && entry !== `${skillPath}/SKILL.md`);
  assert.ok(companions.length <= 20, "Skill has more than 20 companion files");
  assert.ok(companions.every((entry) => files[entry].length <= 5 * 1024 * 1024), "A companion exceeds 5 MB");
  assert.ok(companions.reduce((sum, entry) => sum + files[entry].length, 0) <= 10 * 1024 * 1024,
    "Companions exceed 10 MB in total");
  for (const required of [
    "assets/companies.csv", "assets/names.csv", "references/cela-synthetic-data.md",
    "modules/customer-name/customer-name.md", "modules/repo-lookup/repo-lookup.md",
    "modules/use-case-generation/use-case-generation.md", "modules/convert-existing-kit/convert-existing-kit.md",
    "modules/skilling-kit-builder/skilling-kit-builder.md", "modules/localization/localization.md"
  ]) {
    assert.ok(files[`${skillPath}/${required}`]?.length, `Missing or empty skill file: ${required}`);
  }
  for (const file of paths.filter((entry) => entry.startsWith(`${skillPath}/`) && entry.endsWith(".md"))) {
    for (const token of markdown.parse(files[file].toString("utf8"), {})) {
      for (const child of token.children ?? []) {
        const target = child.type === "link_open" ? child.attrGet("href") :
          child.type === "image" ? child.attrGet("src") : null;
        if (!target || /^(?:[a-z][a-z0-9+.-]*:|#)/i.test(target)) continue;
        const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), decodeURIComponent(target.split("#")[0])));
        assert.ok(files[resolved], `Missing local link in ${file}: ${target}`);
      }
    }
  }
}

export async function assemble({ version, repository, sourceCommit, sourceRoot = root }) {
  assert.match(version, /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/, "Version must be numeric MAJOR.MINOR.PATCH");
  assert.match(repository, /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/, "Invalid repository");
  if (sourceCommit !== null) assert.match(sourceCommit, /^[0-9a-f]{40}$/, "Invalid source commit");
  const files = {};
  await collect(path.join(sourceRoot, skill), skillPath, files);
  const manifest = JSON.parse(await readFile(path.join(sourceRoot, "build", "plugin", "cowork-manifest.json"), "utf8"));
  manifest.version = version;
  const sourceRef = sourceCommit ?? "dev-allskill-combined";
  manifest.developer.websiteUrl = `https://github.com/${repository}`;
  manifest.developer.privacyUrl = `https://github.com/${repository}/blob/${sourceRef}/build/docs/plugin-privacy.md`;
  manifest.developer.termsOfUseUrl = `https://github.com/${repository}/blob/${sourceRef}/build/docs/plugin-terms.md`;
  assert.equal(manifest.$schema, schemaUrl, "Unexpected manifest schema");
  assert.deepEqual(manifest.agentSkills, [{ folder: `./${skillPath}` }], "Manifest must reference the packaged skill");
  files["manifest.json"] = Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`);
  files["color.png"] = icon(192, false);
  files["outline.png"] = icon(32, true);
  files["INSTALL.md"] = await readFile(path.join(sourceRoot, "build", "plugin", "INSTALL.md"));
  validateSkill(files);
  return { files, manifest };
}

async function validateManifest(manifest) {
  const response = await fetch(schemaUrl, { signal: AbortSignal.timeout(30000) });
  assert.ok(response.ok, `Could not fetch Microsoft manifest schema: HTTP ${response.status}`);
  const schema = await response.text();
  const ajv = new Ajv({ strict: false, allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(JSON.parse(schema));
  assert.ok(validate(manifest), `Invalid manifest: ${ajv.errorsText(validate.errors)}`);
  return hash(schema);
}

export async function build({ version, repository, sourceCommit }) {
  const { files, manifest } = await assemble({ version, repository, sourceCommit });
  const schemaSha256 = await validateManifest(manifest);
  const entries = Object.fromEntries(Object.keys(files).sort().map((name) =>
    [name, [files[name], { mtime: new Date("2000-01-01T00:00:00Z") }]]));
  const zip = zipSync(entries, { level: 9 });
  const unpacked = unzipSync(zip);
  assert.deepEqual(Object.keys(unpacked).sort(), Object.keys(files).sort(), "Archive entries changed");
  for (const name of Object.keys(files)) assert.deepEqual(Buffer.from(unpacked[name]), files[name], `Archive mismatch: ${name}`);
  const info = Buffer.from(`${JSON.stringify({ version, sourceCommit, repository, appId: manifest.id, schemaUrl, schemaSha256 }, null, 2)}\n`);
  const sums = Buffer.from(`${hash(zip)}  cowork-plugin.zip\n${hash(info)}  release-info.json\n`);
  const output = path.join(root, "build", "dist");
  await mkdir(output, { recursive: true });
  await Promise.all([
    writeFile(path.join(output, "cowork-plugin.zip"), zip),
    writeFile(path.join(output, "release-info.json"), info),
    writeFile(path.join(output, "SHA256SUMS.txt"), sums)
  ]);
  console.log(`Built Cowork plugin ${version} in ${output}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  build({
    version: process.argv[2] ?? "1.0.0",
    repository: process.env.GITHUB_REPOSITORY ?? "rob-foulkrod/demo-generation",
    sourceCommit: process.env.GITHUB_SHA ?? null
  }).catch((error) => { console.error(error); process.exitCode = 1; });
}
