# Roadmap: the Obsidian plugin

No dates are promised.

## Now

Built from source in the main repository; macOS only; installed by a script into a vault the person names.

## O1. Releases

- A release here for each version: `main.js`, `manifest.json`, `styles.css`, with the engine bundle the plugin starts.
- An install that needs no build: download a release into a vault, or use BRAT.
- The plugin says which engine version it needs and refuses a mismatch in plain words.

## O2. First run

- A first-run page: what is installed, what is missing (Node, Pandoc, TeX, Tesseract), and how to get each.
- The engine's tools set up from inside the plugin.

## O3. Other systems

Follows the platform layer of the main repository (line A of [workbench/ROADMAP.md](https://github.com/scholay-workbench/workbench/blob/main/ROADMAP.md)): Linux, then Windows.

## O4. The community list

Submission to Obsidian's community plugins, once O1 to O3 hold and the plugin meets the list's rules for a plugin that starts a local process.

## O5. Shared pages

Where a page of the panel ([workbench-web](https://github.com/scholay-workbench/workbench-web)) can stand in for a view written against Obsidian's API without losing what Obsidian gives (its editor, links, panes), use the shared one.
