---
name: catalog
description: "Shows what the muath-all marketplace offers by field, with the start command and install line of each plugin. Use for: وش عندك من بلوقنات, وش في المارك بليس, catalog, list plugins."
---

# Catalog

Read `${CLAUDE_PLUGIN_ROOT}/mcp/catalog.json` and show the plugins grouped by field, one line each: name, what it does in plain words, start command. End with the install pattern `/plugin install <name>@muath-all` and the marketplace source `Muath477/Marketplace#muath-all`.

If he names a need, call `maestro_find_plugin` instead and show the top three.

Answer in `${user_config.reply_language}`.
