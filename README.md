# Scholay Workbench for Obsidian

学术工作台的 Obsidian 插件。

The Obsidian plugin of [Scholay Workbench](https://github.com/scholay-workbench/workbench): the library, projects, manuscript versions, citations, outputs and the assistant, inside a vault. It is the first shell and the one the others follow: layout, interaction and style are settled here first.

## State

The plugin works today, on macOS, built from source. Its source is in `apps/obsidian/` of the main repository, and it is installed from there:

```sh
git clone https://github.com/scholay-workbench/workbench.git
cd workbench
npm install
npm run build
node scripts/install-plugin.mjs "<your vault>"
```

This repository will hold the plugin's releases: the built `main.js`, `manifest.json` and `styles.css` Obsidian installs from, and the notes of each version. There is no release yet.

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
