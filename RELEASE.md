# Release and deployment

## Reproduce the static build

```sh
npm ci --ignore-scripts
npm run build
node scripts/build.mjs --check
node scripts/check.mjs
npx playwright install --with-deps chromium firefox webkit
node scripts/social-images.mjs
node scripts/browser-test.mjs
node scripts/site-browser-audit.mjs
node scripts/serve-site.mjs
```

Generated content is deployed through GitHub Actions to GitHub Pages. The module workspace has local React and Vue render-function runtimes; package installation from arbitrary registries, public native execution and remote collaboration are not enabled.

## Release artifacts

The Pages workflow emits a browser audit, responsive screenshots, visual comparisons against the prior successful screenshot artifact when available, and SEO/size results. New or changed screenshots need human review; visual warnings are not treated as failures by default. Lighthouse runs independently against the local build and saves its reports. Its score thresholds are warnings. The history secret scan detects specific patterns in reachable added text lines, not all secret formats or binary objects.

The build generates one 1200×630 social PNG per indexable route in a separate Chromium render step. The redirect configuration in `config/redirects.json` accepts `{ "from": "old/path/", "to": "new/path/" }` entries; targets must already exist and redirects cannot collide or chain. The metadata CSP is route-aware: documentation pages use inline script hashes, while code execution pages need inline/evaluation exceptions and separately sandboxed previews. This is not a replacement for server-enforced headers or hostile-code isolation.

## Optional IndexNow

Set the repository Actions variable `AUTODOCS_INDEXNOW_KEY` to a valid 8–128 character alphanumeric/hyphen verification key. The next Pages build includes the public verification file. Verify that the file is served at the canonical site path. Run `node scripts/indexnow.mjs` for a dry run; add `--submit` with the same environment variable only when you explicitly intend to submit the current sitemap. Submission does not guarantee indexing.

## Rollback

Inspect the failed workflow and preserve its reports. To roll back, revert the relevant source commit on main and let the normal build and deployment workflow run. Do not force-push main or restore generated assets manually. Database migrations and any external service changes require a separate tested backup/rollback plan.

## External services

Supabase migrations, OAuth credentials and live Auth, Cloudflare MCP deployment, hosted AI inference, public native execution, collaborative editing and actual account-deletion administration are operator responsibilities. No account, secret or paid infrastructure is provisioned by this release.
