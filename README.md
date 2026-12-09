# Scholay Workbench for Obsidian

学术工作台的 Obsidian 插件。

The Obsidian plugin of [Scholay Workbench](https://github.com/scholay-workbench/workbench): the library, projects, manuscript versions, citations, outputs and the assistant, inside a vault. It is the first shell and the one the others follow: layout, interaction and style are settled here first.

## State

The plugin works today, on macOS. Its source is in `apps/obsidian/` of the main repository; this repository holds its releases. None has been published yet: the release workflow is in place and has not been run.

You need Node 23.3 or later (the engine uses `node:sqlite`) and Obsidian 1.10 or later, desktop. What a build of a PDF or Word file needs is in the main repository's README.

## Installing from a release

Each release, tagged with its version (`0.1.0`), holds:

| File | What it is |
| --- | --- |
| `scholay-workbench-<version>.zip` | The plugin with its engine: one folder, `scholay-workbench/` |
| `main.js`, `manifest.json`, `styles.css` | The plugin alone |
| `scholay-workbench-engine-<version>.tar.gz` | The engine of that version, which the plugin alone downloads |
| `SHA256SUMS` | The digest of each file |

The simplest install: unzip `scholay-workbench-<version>.zip` into your vault's `.obsidian/plugins/`, so that `.obsidian/plugins/scholay-workbench/main.js` exists, then turn on Scholay Workbench under Settings, Community plugins. Check the zip first if you like:

```sh
shasum -a 256 -c --ignore-missing SHA256SUMS
```

Or put only `main.js`, `manifest.json` and `styles.css` into `.obsidian/plugins/scholay-workbench/`: the plugin then asks to download its engine (below).

## Installing with BRAT

[BRAT](https://github.com/TfTHacker/obsidian42-brat) installs a plugin from a GitHub repository's releases. In BRAT's settings, add a beta plugin with the repository `scholay-workbench/workbench-obsidian`, and turn the plugin on. BRAT puts `main.js`, `manifest.json` and `styles.css` into the vault, and updates them when a new release comes out.

When the plugin starts without its engine, or after an update that brought a new `main.js` but left the engine of the earlier version, it shows a dialog:

- what it would download: `scholay-workbench-engine-<version>.tar.gz`, its size, and its address on this repository's release of the same version;
- where it would put it: the plugin's own folder, `.obsidian/plugins/scholay-workbench/`;
- the SHA-256 it checks the download against before anything is written.

Nothing is downloaded unless you choose Download. The command "Download Scholay's engine" opens the same dialog later. You can also unpack the engine yourself: its files go straight into the plugin's folder, beside `main.js`.

## The engine and versions

The plugin starts the engine, a separate Node program, and talks to it over a local socket. At each connection it asks the engine its version (`system.version`) and refuses an engine outside the range it needs, saying which version it needs and how to get it. A plugin of version 0.1.x needs engine 0.1.x and door 1 protocol 1.x. One engine serves every vault on the computer that uses the same data folder; if another vault started an older engine, close the other vaults, wait a minute and reload.

How a plugin installed without its engine gets it, and why, is recorded in `ROADMAP.md` (O1).

## Network use

The plugin reaches one remote service of its own: GitHub, to download the engine bundle of its version from this repository's release (`github.com/scholay-workbench/workbench-obsidian/releases`), only when you choose Download in the dialog above. It is needed because a plugin installed from its three files has no engine. A plugin installed from the zip, or built from source, never downloads it. The plugin talks to its engine over a local socket on your computer.

## Making a release

A maintainer runs the workflow Release (Actions, Run workflow) with a workbench version whose release `v<version>` in [workbench](https://github.com/scholay-workbench/workbench) is published. It downloads that release's files, checks them against its `SHA256SUMS` and checks that `main.js` carries the engine bundle's digest (`scripts/prepare-release.mjs`), and makes a draft release here. The default branch is not changed by a draft.

Once the draft has been read, the maintainer runs the workflow again with the same version and **publish** ticked. It checks the files again, uploads them over the draft's, publishes the release, and only then records the version in `manifest.json` and `versions.json` at the root. Obsidian and BRAT read the root manifest as saying that a release of that version can be downloaded, so it never names a release that is still a draft.

## From source

```sh
git clone https://github.com/scholay-workbench/workbench.git
cd workbench
npm install
npm run build
node scripts/install-plugin.mjs "<your vault>"
```

A plugin built this way carries no engine digest and never downloads one: the install script puts the engine beside it.

## The family

| Repository | What it is |
| --- | --- |
| [workbench](https://github.com/scholay-workbench/workbench) | The engine, its rules and its protocol; the command line and the local service |
| [workbench-web](https://github.com/scholay-workbench/workbench-web) | The panel: one interface for the browser, the desktop application and VS Code |
| [workbench-obsidian](https://github.com/scholay-workbench/workbench-obsidian) | The Obsidian plugin |
| [workbench-desktop](https://github.com/scholay-workbench/workbench-desktop) | The desktop application |
| [workbench-vscode](https://github.com/scholay-workbench/workbench-vscode) | The VS Code extension |
| [workbench-examples](https://github.com/scholay-workbench/workbench-examples) | Sample projects |

The whole plan, with the order the lines depend on each other in, is in [workbench/ROADMAP.md](https://github.com/scholay-workbench/workbench/blob/main/ROADMAP.md).

## Licence

MIT. See `LICENSE`.
