# Security policy

AutoDocs is a static documentation site. Report security issues using GitHub's private vulnerability reporting if enabled; otherwise contact the maintainer privately rather than publishing exploit details.

The browser playground and practice runner are intended for trusted user-written snippets. Workers and iframe sandboxing reduce some risks but do not create an adversarial execution boundary. Client-side rate limits are bypassable; native compilers require a separate hardened execution service. No secrets should be pasted into snippets or share links. Third-party browser runtimes and editor dependencies may require network access.

The local read-only MCP server exposes only documentation. The optional local HTTP API binds to loopback, limits requests, rejects unexpected Host headers and can require a bearer token configured through AUTODOCS_API_TOKEN. Do not expose it publicly without a dedicated security review, TLS, authentication and appropriate rate limits.

Browser storage contains learning progress and preferences. No hosted accounts, shared team database or AI inference service is included.
