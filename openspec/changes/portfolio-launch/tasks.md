# Tasks

## 1. Hosting configuration

- [x] 1.1 Add `wrangler` and `wrangler.jsonc` with 404 page handling; verify a deploy dry run succeeds without signing in
- [x] 1.2 Run the browser tests against `wrangler dev`; verify the existing tests pass

## 2. Secure delivery

- [x] 2.1 Add `public/_headers` and keep styles external; verify header, policy and script-blocking tests pass on both pages
- [x] 2.2 Exclude the email address from obfuscation; verify the marker surrounds it in the built page

## 3. Documentation and integration

- [x] 3.1 Document the Cloudflare setup in `README.md`; verify the settings match `wrangler.jsonc` and `package.json`
- [ ] 3.2 Open a pull request; verify all checks pass

## Workflow follow-up

- The repository owner connects the repository in Cloudflare and checks the live headers.
- Archive this change once the site is live.
