// Checks a workbench release's files for one version and prepares this repository's release from them.
//   node scripts/prepare-release.mjs <folder with the downloaded files> <version>
//
// It refuses unless: every file it attaches is listed in the workbench's SHA256SUMS with that digest;
// manifest.json names this plugin and the version; and main.js carries the SHA-256 of the engine bundle
// beside it (so the plugin downloads exactly that bundle). Then it writes manifest.json and versions.json
// at the root of this repository, and, in the folder, replaces SHA256SUMS with the lines of the files attached here and writes
// assets.txt listing them.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const [dir, version] = process.argv.slice(2);
const fail = (message) => {
  console.error(message);
  process.exit(1);
};
if (!dir || !version) fail("Usage: node scripts/prepare-release.mjs <folder> <version>");
if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`Not a version: ${version} (write it as 1.2.3, without a v)`);

const bundle = `scholay-workbench-engine-${version}.tar.gz`;
const zip = `scholay-workbench-${version}.zip`;
const assets = ["main.js", "manifest.json", "styles.css", bundle, zip];

const sumsFile = path.join(dir, "SHA256SUMS");
if (!fs.existsSync(sumsFile)) fail(`No SHA256SUMS in ${dir}`);
const listed = new Map(
  fs
    .readFileSync(sumsFile, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const m = /^([0-9a-f]{64}) [ *](.+)$/.exec(line);
      if (!m) fail(`A line of SHA256SUMS that does not read: ${line}`);
      return [m[2], m[1]];
    }),
);
const digest = (file) => createHash("sha256").update(fs.readFileSync(file)).digest("hex");
for (const a of assets) {
  const file = path.join(dir, a);
  if (!fs.existsSync(file)) fail(`Missing from the workbench release: ${a}`);
  if (!listed.has(a)) fail(`Not in SHA256SUMS: ${a}`);
  const found = digest(file);
  if (found !== listed.get(a)) fail(`${a}: SHA-256 ${found}, but SHA256SUMS says ${listed.get(a)}`);
}

const manifest = JSON.parse(fs.readFileSync(path.join(dir, "manifest.json"), "utf8"));
if (manifest.id !== "scholay-workbench") fail(`manifest.json is for ${manifest.id}, not scholay-workbench`);
if (manifest.version !== version) fail(`manifest.json says ${manifest.version}, not ${version}`);
if (!fs.readFileSync(path.join(dir, "main.js"), "utf8").includes(listed.get(bundle)))
  fail(`main.js does not carry the SHA-256 of ${bundle}: it was not built with this engine bundle`);

fs.writeFileSync("manifest.json", JSON.stringify(manifest, null, 2) + "\n");
const versions = fs.existsSync("versions.json") ? JSON.parse(fs.readFileSync("versions.json", "utf8")) : {};
versions[version] = manifest.minAppVersion;
fs.writeFileSync("versions.json", JSON.stringify(versions, null, 2) + "\n");
fs.writeFileSync(sumsFile, assets.map((a) => `${listed.get(a)}  ${a}`).join("\n") + "\n");
fs.writeFileSync(path.join(dir, "assets.txt"), [...assets, "SHA256SUMS"].join("\n") + "\n");
console.log(`${version}: ${assets.length} files checked against SHA256SUMS; main.js carries ${bundle}'s digest`);
