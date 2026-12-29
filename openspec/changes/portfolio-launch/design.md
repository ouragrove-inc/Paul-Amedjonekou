# Design

## Context

See proposal.md for motivation. The site is static, has no JavaScript and loads one external stylesheet.

## Goals / Non-Goals

**Goals:**

- The tested setup is the deployed setup
- No deployment credentials in GitHub

**Non-Goals:**

- Server code
- Preview deployments, which would put drafts on public addresses

## Decisions

### Workers static assets, not Pages
Cloudflare recommends Workers for new static sites. `wrangler.jsonc` points at `dist/`, with no Worker script. **Alternative:** Pages, which still works but is no longer the recommended start.

### Cloudflare builds from GitHub
The owner connects the repository through Workers Builds, which deploys `main` after each merge. **Alternative:** deploying from GitHub Actions, which needs a stored API token.

### Headers in `public/_headers`
Cloudflare applies this file to static responses. Styles are always external files (`inlineStylesheets: "never"`), so the policy needs no `unsafe-inline`.

### Tests use `wrangler dev`
It applies `_headers` and 404 handling the way Cloudflare does. **Alternative:** Astro's preview server, which ignores both settings.

### Email obfuscation is turned off in the markup
`<!--email_off-->` comments exclude the address. The feature would otherwise inject a script that the policy blocks.

## Risks / Trade-offs

- [A future feature needs JavaScript] → Extend the policy in that change, with its own spec
- [Browsers enforce HTTPS for a year] → Acceptable: Cloudflare serves HTTPS
- [Cloudflare features that inject scripts will not work] → Documented in the README

## Migration Plan

Merge, then the owner connects the repository. Roll back from the Worker's deployment list in the Cloudflare dashboard.
