# AutoDocs implementation status

The public site is static by default. This is a substantial independent developer platform, not a claim of full feature parity with every competitor.

| Area | Delivered | Remaining / verification |
|---|---|---|
| Documentation | 113 original guides, 54 references, selected real BCD tables, source audits, three AutoDocs corpus snapshots | Comprehensive upstream API and historical release coverage, translations, editorial review, Baseline data |
| Search and UX | Fuzzy and concept retrieval, filters, saved articles, collections, history, settings, PWA, offline downloads, full local backup | Full design-system and accessibility audit across every page, browser library toggles |
| Playground | Browser snippets, enhanced editor, local multi-file web workspace, JSON project transfer, local Docker CLI with stdin and resource limits | Public native compilation, package-managed browser IDE, debugger, language-aware formatting/autocomplete, untrusted execution security |
| Roadmaps | 20 connected paths, independent progress, graph editor, local graph export, optional moderated community submissions | Rich hand-authored prerequisite graphs, more role coverage, fully provisioned community |
| Learning | 12 courses, 99 lesson slots, 24 JavaScript exercises, 42 quiz questions, 16 flashcards | More languages and exercises, validated assessments, mentoring and certifications |
| Agents | Raw Markdown, JSON, llms files, local MCP/HTTP/CLI, actual archived AutoDocs snapshots, lexical concept retrieval, optional local Ollama tutor | Hosted MCP, true embeddings, full version-aware upstream ingestion, model-backed service deployed |
| Accounts and teams | Optional Supabase UI and RLS schema, private learning backup, moderated roadmap submission, opt-in team progress | Actual Supabase project configuration, auth integration testing, cloud abuse controls, automatic conflict-aware synchronization |
| Quality | Build/link/syntax checks, coding and search tests, browser smoke tests, backend policy workflow, local runner workflow | Broader runtime verification, complete penetration/accessibility/performance audits, verified search-engine ownership and indexing |

For backend configuration see backend/README.md. For native code execution, versioned retrieval and local AI setup see LOCAL_TOOLS.md. Run the build before serving. Never expose the local runner as a public execution service.

## Structural implementation update

The new shared shell, empty versioned library registry, Markdown/OpenAPI import CLI, imported-library retrieval, graph studio, assessment engine, workspace enhancements, offline manager, optional remote API adapter and optional profile/moderation migration are independent of future content migration. See PLATFORM_ARCHITECTURE.md. Existing corpus data is preserved. Full MDX component evaluation, advanced IDE capabilities, native multi-tenant execution, neural retrieval, hosted AI, automatic synchronization, OAuth, live provider provisioning, and site-wide production audits remain outstanding.

## Additional structural work

Added source adapters, safe Markdown component rendering, version block comparison, local embedding and hybrid retrieval, MCP resources/prompts, graph minimap and duplication, assessment resume, modular course studio, local multi-runtime grading, dashboard milestones and favorites, advanced workspace editor, conflict-safe cloud backup migration, password change, feed generation, bounded offline cache, and SEO/secret/dependency audit workflows. Existing content remains unchanged. The model adapter uses a mock provider in CI; live model inference and cloud providers require configuration. Full parity remains outstanding: executable MDX, remote sandbox, package-managed framework IDE, full collaborative editing, advanced assessment proctoring and verification, production OAuth/automatic sync, live AI chat, and comprehensive security/performance/accessibility audits.

## Phases 23–32 structural update

Added named build stages and incremental file writes, display preferences, declarative Markdown components, document comparison and exports, full-text passage search, nested module projects with locally bundled esbuild WebAssembly and React/Vue, grouped graph editing, rubric evaluation, a local streaming AI gateway, local data reconciliation, PKCE sign-in/recovery and moderated community discussions. Release architecture adds redirect validation, per-page PNG social assets, route-aware CSP, an explicit offline module download, browser audits and Lighthouse/history scanning. Existing content data was not migrated. The hosted site remains static and accountless; model inference, live OAuth, Supabase/Cloudflare provisioning, remote native compilation, server-side account deletion and real-time collaboration require external setup. CSP has intentionally relaxed policies on browser code execution pages and is not equivalent to a hardened multi-tenant sandbox. Browser and accessibility audit warnings must be reviewed; visual baseline comparison requires a prior artifact. IndexNow requires an operator-supplied key and explicit submission. No claims of full competitor parity or exhaustive security certification.

The npm lockfile is generated from the registry and committed; workflows use npm ci. The history scan covers reachable text diffs and known patterns rather than binary blobs or unknown secret formats. See RELEASE.md for reproducible release checks.
