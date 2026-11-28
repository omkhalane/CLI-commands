# Contributing to CLI Commands

Edit `content/library.json` (canonical content). Guides use slug, title, category, level, description, prerequisites, command pairs, example workflow, safety notes and official URL. Reference entries use slug, title, category, description, syntax, platform assumptions, options, example pairs, caveats, related guide slug and official URL. Glossary entries are term/definition pairs. The deep object provides guide-specific overview, example explanation and troubleshooting text.

Use original explanations, accurate syntax, explicit platform assumptions, safe examples and links to official manuals. Do not imply examples were tested if they were not. Avoid secrets, destructive defaults and unverified compatibility claims.

Run `node scripts/build.mjs` and `node scripts/build.mjs --check`. Review rendered articles, links, search, keyboard navigation and both color themes. Test examples in a disposable environment. Submit a pull request with the reason for each change.
