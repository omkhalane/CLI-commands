# Contributing

Edit `content/guides.json` rather than generated pages. Each article is an array of slug, title, category, level, description, prerequisites, command/description pairs, workflow commands, safety notes and official reference URL. Use unique lowercase slugs, accurate platform notes, descriptive titles and practical, non-destructive examples. Explain placeholders, prerequisites, expected behavior and any destructive side effects. Do not include credentials or recommend bypassing security controls.

Run `node scripts/build.mjs` followed by `node scripts/build.mjs --check`. Review the generated Markdown and HTML, test examples in a disposable environment, and check search, keyboard navigation and mobile layout. Open a pull request explaining changes and any platform-specific assumptions.
