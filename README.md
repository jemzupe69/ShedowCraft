# ShedowCraft

**Minecraft resources by ShadowByte Studio.**

ShedowCraft is a small resource library for Minecraft players and server owners. It provides ready-to-download files and a place to request custom work through Discord.

## Website files

- `index.html` — page structure
- `style.css` — visual design and responsive layout
- `script.js` — resource catalog, search and category filters
- `config.js` — Discord invite and site settings
- `downloads/` — downloadable resources

## Adding a resource

1. Upload the file into the `downloads/` folder.
2. Open `script.js`.
3. Add an object to the `resources` array with its title, description, category, extension, version, tags and file path.
4. Commit the changes.

Available categories: `skrypt`, `plugin`, `mod`, `konfiguracja`, `inne`.

## Discord

Custom requests are handled through the Discord invite configured in `config.js`.

## Publishing

The repository is currently private. GitHub Pages on a free plan generally requires a public repository; keep this repository private during development, then make it public or use a hosting option that supports private repositories when you are ready to publish.

---

© ShadowByte Studio