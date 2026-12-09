# Roadmap: the Obsidian plugin

No dates are promised.

## Now

Built from source in the main repository; macOS only; installed by a script into a vault the person names.

## O1. Releases

- A release here for each version: `main.js`, `manifest.json`, `styles.css`, with the engine bundle the plugin starts. Built: the workflow Release, from the workbench release of the same version, checked against its `SHA256SUMS`; `manifest.json` and `versions.json` at the root, moved to a version only once its release is published. Not yet run on GitHub.
- An install that needs no build: download a release into a vault, or use BRAT. Built: the README says how.
- The plugin says which engine version it needs and refuses a mismatch in plain words. Built, in the main repository (`apps/obsidian/needs.ts`, `system.version`).

### How a plugin installed with its three files gets its engine

Decided 2026-12-09. The plugin, when its engine is missing or is not the one of its version, offers to download the engine bundle of its exact version from its own release here, and does so only when the person chooses Download.

- **The digest is in the plugin.** The release build writes the bundle's name, size and SHA-256 into `main.js`. The download is checked against that digest before anything is written, so a bundle changed on the release or in transit is refused whatever the release page says; `SHA256SUMS` is for people checking by hand.
- **The person is told before.** The dialog names the file, its size, the address it comes from, the folder it goes into and the digest. Nothing is fetched at start-up without that answer.
- **It writes only its own names, only in its own folder.** The bundle is unpacked into a staging folder inside the plugin's folder and then moved into place; it may hold only the engine's names (`engine.mjs`, `shim.mjs`, `templates/` and the like), never `main.js`, `manifest.json`, `styles.css` or the settings in `data.json`. An earlier engine is moved aside into `.engine-previous/`, which the next download replaces.
- **Why not the alternatives.** Shipping the engine inside `main.js` would make every update carry the whole engine and the resources it reads (a release build of 0.1.0 from the public tree, 2026-12-09, gave a 545,451-byte engine tar.gz, against 1,442,818 bytes for `main.js` alone), and Obsidian keeps a community plugin to `main.js`, `manifest.json` and `styles.css`; a script outside Obsidian would leave BRAT users with a plugin that does not start; fetching "the latest engine" would break the rule that a plugin runs the engine of its own version. The zip with plugin and engine together stays the simplest install for a person who downloads by hand.
- **A risk to the community list, not settled.** Obsidian's developer policies (read 2026-12-09, "Developer policies" in obsidian-developer-docs) say that plugins must not "install or update themselves or their dependencies", and allow network use only when the README says which remote services are used and why. The README says the latter. The engine download is a plugin installing a dependency, so a plugin that downloads its engine may well be refused at community review (O4). It serves installs by hand and with BRAT now; before O4, either Obsidian's reviewers agree to it, or the listed plugin stops downloading and the engine comes another way (installed by the person, from npm or the release zip, with the plugin saying how).
- **What stays outside the plugin.** Node itself, and the programs a build needs (Pandoc, TeX, LibreOffice, Tesseract), are not downloaded; the first-run page (O2) says what is missing and how to get it.

## O2. First run

- A first-run page: what is installed, what is missing (Node, Pandoc, TeX, Tesseract), and how to get each.
- The engine's tools set up from inside the plugin.

## O3. Other systems

Follows the platform layer of the main repository (line A of [workbench/ROADMAP.md](https://github.com/scholay-workbench/workbench/blob/main/ROADMAP.md)): Linux, then Windows.

## O4. The community list

Submission to Obsidian's community plugins, once O1 to O3 hold and the plugin meets the list's rules for a plugin that starts a local process. The engine download of O1 is the open question there: the policies forbid a plugin installing its dependencies (see O1).

## O5. Shared pages

Where a page of the panel ([workbench-web](https://github.com/scholay-workbench/workbench-web)) can stand in for a view written against Obsidian's API without losing what Obsidian gives (its editor, links, panes), use the shared one.
