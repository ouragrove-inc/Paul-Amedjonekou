# Tasks

## 1. Project setup

- [x] 1.1 Create the Astro project files (`package.json`, lockfile, `astro.config.mjs`, `tsconfig.json`, `.nvmrc`, `.gitignore`) with TypeScript 6 and Tailwind CSS 4; verify `npm ci` and `npm run build` succeed
- [x] 1.2 Add `format:check`, `check`, `build` and `test` scripts with Prettier and `astro check`; verify the first three pass on a clean install
- [x] 1.3 Add Playwright with Chromium and axe, serving the production build; verify `npm test` runs a trivial test against it

## 2. Site shell

- [x] 2.1 Add design tokens and base styles using system fonts; verify the build output contains no external font or style URL
- [x] 2.2 Build the shared layout (French language, title, description, landmarks, skip link); verify tests for those `site-shell` requirements pass
- [x] 2.3 Build the home page with Paul's name and a neutral introduction; verify the single-heading test passes
- [x] 2.4 Build the French 404 page with a home link; verify its test passes on an unknown address
- [x] 2.5 Test 320-pixel width, contrast and JavaScript disabled on both pages; verify all pass

## 3. Visitor privacy

- [x] 3.1 Test that both pages make no third-party request and create no cookie or storage entry; verify the tests pass
- [x] 3.2 Test the built files for `tel:` links and Togolese phone numbers; verify it fails on a temporary fake number, then passes once that is removed

## 4. Automation and documentation

- [x] 4.1 Add `.github/workflows/ci.yml` with the `Site checks` job; verify actionlint and zizmor report no findings
- [x] 4.2 Add npm to `.github/dependabot.yml`, ignoring TypeScript major updates; verify zizmor reports no findings
- [x] 4.3 Add `Site checks` to `.github/rulesets/protect-main.json`; verify the name matches the CI job exactly
- [x] 4.4 Update `README.md` with local commands and the manual ruleset update; verify each documented command runs as written

## 5. Integration

- [x] 5.1 Run every script from a clean install, plus Trivy with the CI settings; verify all pass
- [x] 5.2 Open a pull request; verify `Site checks` and all seven required checks pass

## Workflow follow-up

- After merge, the repository owner adds `Site checks` to the live ruleset.
- Archive this change once it is merged.
