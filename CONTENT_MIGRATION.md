# Future documentation migration

The source adapter accepts an explicit reviewed manifest, with `type: "github"`, `owner`, `repo`, exact 40-character `commit`, `paths` (Markdown files), and `id`, `version`, `locale`, `license`. Use `node scripts/source-adapters.mjs manifest.json` to prepare an import preview; then review and merge with the existing merge CLI.

Only public, pinned GitHub raw content is fetched, with no credentials, redirects, or arbitrary hosts. Imported pages resolve relative links to matching registered documents or their original source; images can resolve to the pinned GitHub raw URL. Binary assets are not copied locally. Markdown remains inert; fenced `math` renders safe MathML, supported languages are highlighted, and footnotes render as linked references. Version comparison shows the differing block between the common prefix and suffix, not a full edit-distance diff. Install CI dependencies before building. No content was migrated by this implementation.
