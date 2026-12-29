# Design

## Context

See proposal.md for motivation. The repository contains only a README, OpenSpec files and GitHub configuration. `main` requires a pull request and seven passing checks. The `Ouraking` account contributes through a fork, so pull request workflows run with a read-only token.

## Goals / Non-Goals

**Goals:**

- Plain static files that any host can serve
- Checks that run the same way locally and in CI
- Few dependencies

**Non-Goals:**

- A component library, CMS, server code or client-side framework
- Final visual identity: tokens are a starting point to refine with real content

## Decisions

### Astro with static output
Astro ships HTML with no client JavaScript by default, which suits a content site read on mobile data. **Alternative:** Next.js, already used in another portfolio, but it ships a client runtime this site does not need.

### TypeScript 6, not 7
`@astrojs/check` 0.9.12 supports TypeScript `^5 || ^6` only. Pin 6.x and have Dependabot ignore TypeScript major updates until support arrives. **Alternative:** drop type checking of `.astro` files, which loses more than it gains.

### Tailwind CSS 4 through its Vite plugin
Tokens live in one CSS file using `@theme`. **Alternative:** plain CSS, which is viable but gives later pages less consistency.

### Override three vulnerable build packages
Astro 7.5.4 brings in `css-select`, `css-what` and `domutils` versions with known advisories through `svgo`. `package.json` overrides them with patched versions. Remove the overrides once `svgo` uses patched versions itself. **Alternative:** ignoring the advisories, which would weaken the dependency review gate.

### Build packages are regular dependencies
Trivy and dependency review skip or relax checks on development dependencies. Astro and Tailwind produce the published site, so they are listed under `dependencies` and get scanned. Test and formatting tools stay in `devDependencies`.

### System fonts
No download and no third-party request. **Alternative:** self-hosted fonts, which can be added with the final visual identity.

### Tests run against the built site
Playwright serves the production build and checks each spec scenario in Chromium, with axe for contrast. This covers focus, viewport width, network requests and storage, which HTML parsing cannot. **Alternative:** parsing the HTML with Node's test runner: faster, but it misses those behaviours.

### One CI job with a stable name
A single `Site checks` job runs format check, type check, build and tests, using `npm ci` and the Node version in `.nvmrc`. It follows the existing workflows: no default permissions, SHA-pinned actions, no persisted credentials.

### Require the check after it exists
`protect-main.json` gains `Site checks` in this change. The owner updates the live ruleset only after the check has passed and this change is merged, so no pull request waits for a check that does not exist.

## Risks / Trade-offs

- [CodeQL does not analyse `.astro` files] → Keep logic in `.ts` files, which it does cover
- [Browser tests make CI slower] → Chromium only, with few pages
- [The ruleset file and live ruleset drift apart] → Document the manual update in the README
- [New packages may trigger Trivy or dependency review] → Fix or replace the package; do not lower the gate

## Migration Plan

Nothing is deployed yet. Rollback is reverting the merge commit, and removing `Site checks` from the live ruleset if it was already required.
