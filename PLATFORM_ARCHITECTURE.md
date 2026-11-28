# AutoDocs platform architecture

Content is independent of presentation. Existing content files remain unchanged. `content/libraries.json` is a separate validated registry for future imports. Schema version 1 describes libraries, versions, locales and nested document paths; each document records source and license, Markdown, optional API signature, parameters, return value, errors and status. No unreviewed content is published automatically.

## Build and import

```sh
npm install --no-save --package-lock=false markdown-it@14.1.0 yaml@2.8.1
node scripts/build.mjs
node scripts/import-content.mjs markdown ./my-docs my-library v1 en https://example.com/docs MIT
node scripts/import-content.mjs openapi ./openapi.yaml my-api v1 en https://example.com/api MIT
node scripts/import-content.mjs json ./bundle.json
```

The CLI writes a new `content/import-preview.json` (refuses to overwrite). Review content, attribution and links, then explicitly merge into `content/libraries.json`. It does not fetch third-party sites, migrate assets, execute MDX/JSX, or publish automatically. Markdown HTML is escaped. Relative links and assets must be checked when migrating; imported Markdown must use valid paths or absolute source URLs. Library pages are static HTML with version/language routes, raw Markdown, navigation and search metadata.

Shared UI tokens and behavior live in src/core.css and src/core.js; legacy pages retain their existing individual feature engines. New pages use the common static page builder. The platform uses local browser storage by default; optional backend configuration remains separate. See backend/README.md and LOCAL_TOOLS.md.

## Optional remote services

The edge/ adapter provides protected REST and stateless MCP retrieval when deployed separately. See edge/README.md. The existing optional Supabase account/backup/team migration remains unchanged and unprovisioned. No secret or provider account is created automatically.

Additional engine notes: CONTENT_MIGRATION.md, HYBRID_RETRIEVAL.md, WORKSPACE_EDITOR.md, LEARNING_ENGINE.md. Use npm install to install declared dependencies. Site audit emits reports/site-audit.json; dependency audit is a separate workflow. The secret check is a limited tracked-file scan, not a substitute for full repository-history scanning.
