# AutoDocs implementation status

This is a staged open-source implementation, not full feature parity with MDN, roadmap.sh, StackBlitz, Context7 or other services.

| Phase | Delivered | Remaining |
|---|---|---|
| 1 Content | Expanded original language, framework, database, AI, DSA and testing introductions; current corpus metadata; weekly source URL audit | Comprehensive API coverage, verified upstream compatibility/version matrix, translations, deeper editorial review |
| 2 UX/search | Fuzzy ranking, aliases, filters, highlights, reading preferences, bookmarks/history, offline caching and manifest | Full design-system overhaul, audited WCAG conformance, library toggles, multi-language UI |
| 3 Playground | Existing JS, HTML/CSS, TypeScript, Python, SQLite browser runtimes; editor upgrade with CDN fallback, line numbers, autosave, share and project backup | Secure native compilers, multi-file execution, terminal, package install, debugger, server rate limits, language-aware formatter/autocomplete |
| 4 Roadmaps | Visual branching, independent subtopic tracking, custom draggable graph and local export | Hand-authored prerequisite graphs for every map, community publishing, cross-device sync |
| 5 Learning | Test-graded JavaScript exercises, reference solutions, flashcards, review intervals and daily challenge | Full course catalog, many more exercises and languages, accredited certification, mentoring |
| 6 Agents | Static JSON/Markdown, current snapshot metadata, local search CLI and read-only MCP/HTTP retrieval | Hosted semantic retrieval, historical versions, upstream ingestion, model-backed answers and hosted MCP |
| 7 Backend | Existing local learning and reader persistence; clear data boundaries | Authentication, cloud/team synchronization, public community submissions/moderation, real AI services |
| 8 Hardening | Build/link validation, script/JSON checks, selected example and exercise tests, MCP smoke tests, browser smoke test workflow, source audit | Comprehensive security audit, full accessibility/performance coverage, verified external indexing and rankings |

Run the build before serving the repository. Local HTTP API: node scripts/api-server.mjs (loopback only; optional AUTODOCS_API_TOKEN). Agent integration: node scripts/mcp.mjs. No external service accounts or API keys are created by these changes.
