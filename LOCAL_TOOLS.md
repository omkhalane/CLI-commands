# Local execution and AI tutoring

The public site is intentionally static. Native runtimes are available through a separate **local** Docker CLI; it is not a hosted multi-tenant code execution service.

```bash
node scripts/run-local.mjs --list
docker pull gcc:14
node scripts/run-local.mjs c main.c
docker pull python:3.13-slim
node scripts/run-local.mjs python main.py input.txt
```

The runner accepts a single source file and optional stdin file, uses an allowlisted language image, does not pull automatically, mounts only a disposable source directory read-only, disables networking, drops capabilities and applies process, CPU, memory, output and time limits. Linux Docker is the intended environment. Compiler images are version-tagged but tags may change; pin trusted image digests for reproducible use. Docker containers alone do not establish an adversarial sandbox. Run only trusted code on your device, preferably in a disposable VM using rootless Docker. Do not expose the runner as an internet service. CI smoke tests cover Python and C only; other listed runtimes are not independently verified.

## Local AI tutor

Install Ollama and a model appropriate for your hardware. Start the local Ollama server, then:

```bash
node scripts/build.mjs
AUTODOCS_OLLAMA_MODEL=your-installed-model node scripts/tutor.mjs "How do promises handle errors?"
```

The tutor selects lexical concept matches, sends the question and selected documentation to the loopback Ollama endpoint and lists source URLs. It has no execution tools and does not automatically run code. Confirm your chosen model is local and review generated answers and citations. No model is downloaded automatically or hosted by AutoDocs.

## Historical retrieval

```bash
node scripts/query.mjs versions
node scripts/query.mjs get guide:javascript-arrays autodocs-49
node scripts/query.mjs concept "How do JavaScript promises handle errors?"
node scripts/query.mjs evidence "What is a Git commit?"
```

The archived corpus snapshots are actual historical AutoDocs source files, not full upstream library version mirrors. Concept search uses tokens, synonyms and relevance scoring; it is not neural embedding retrieval.

Sources: https://docs.docker.com/engine/containers/resource_constraints/ and https://docs.ollama.com/api.
