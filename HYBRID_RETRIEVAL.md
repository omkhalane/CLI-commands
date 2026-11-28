# Local hybrid retrieval

The build generates chunks from actual raw Markdown when available, with stable content-derived IDs, source metadata and overlap. Keyword retrieval requires no model. Neural retrieval is optional and local: start Ollama and install an embedding model appropriate for your machine, then:

```sh
node scripts/build.mjs
AUTODOCS_EMBED_MODEL=your-local-model node scripts/hybrid.mjs index
AUTODOCS_EMBED_MODEL=your-local-model node scripts/hybrid.mjs search "array mapping"
node scripts/hybrid.mjs search "array mapping"
```

The local vector file is not part of the published site. The index reuses unchanged chunk vectors for the same model; changed chunks are embedded again. Ranking fuses lexical and cosine ranks. Tests use a deterministic mock embedding provider; real Ollama inference is not verified. The stdio MCP server also supports resources and prompts. Hosted inference and vector services require separate provisioning.