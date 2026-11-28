# Optional remote read-only API

The Worker is an operator-deployable adapter; it has not been deployed to a live Cloudflare account. It implements a restricted subset of the 2025-11-25 Streamable HTTP MCP protocol (stateless JSON responses) and REST search/article retrieval, including text/markdown negotiation. It does not execute code or provide AI inference.

Install a current Wrangler CLI, authenticate your own Cloudflare account, choose a unique rate limit namespace ID, and set a strong secret with `wrangler secret put AD_API_TOKEN --config edge/wrangler.json`. Then run `wrangler deploy --config edge/wrangler.json`. Configure MCP clients to use the deployed /mcp endpoint and Bearer authorization, if the client supports it. Do not expose the token in browser HTML, repository variables or URLs. The Worker fails closed without the secret or rate-limit binding. Rate limiting is per Cloudflare location; it is not a globally synchronized quota.

Unit tests mock the binding; production integration, provider quotas, protocol client interoperability and live source retrieval need testing before launch. Refer to https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/ and https://modelcontextprotocol.io/specification/2025-11-25/basic/transports.
