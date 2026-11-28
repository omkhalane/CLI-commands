# Optional local AutoDocs assistant

GitHub Pages serves evidence search without a model. To enable streaming model answers, build the repository and start the loopback-only gateway:

```sh
npm ci --ignore-scripts
npm run build
AUTODOCS_AI_PROVIDER=ollama AUTODOCS_AI_MODEL=your-installed-model node scripts/assistant-server.mjs
```

Open the local URL printed by the server. Ollama must be running on 127.0.0.1:11434. An optional OpenAI adapter accepts an explicitly configured model and OPENAI_API_KEY in the server environment (never in a website bundle). The UI requires consent before sending question, conversation history and retrieved documentation to that external provider. External requests may incur charges. This gateway is not an internet-facing hosted service; do not expose its port. It uses bounded input/output, one active request, strict loopback host and same-origin POST checks. Tests mock the model response; live provider inference requires your configuration. Retrieved text and model outputs are untrusted and answers must be reviewed.

Personal data center exports local snapshots, identifies three-way conflicts and downloads reconciled snapshots. It does not automatically apply or upload them; local code and chat data can contain secrets even when known credential keys are excluded.
