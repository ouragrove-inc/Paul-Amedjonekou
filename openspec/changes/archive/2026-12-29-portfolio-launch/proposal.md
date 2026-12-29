# Proposal

## Why

The portfolio is finished but not online. Recruiters need a public address, and the site should be delivered with strict security settings from its first day.

## What Changes

- Add the configuration to host the built site on Cloudflare Workers static assets.
- Send security headers with every page, including a policy that allows no scripts.
- Keep the email address readable when Cloudflare's email obfuscation is on.
- Run the browser tests against Cloudflare's local server, so headers and the 404 page are tested as served.
- Document how to connect the repository and put the site online.

Out of scope: a custom domain, analytics, and deployment from GitHub Actions.

## Capabilities

### New Capabilities

- `secure-delivery`: the security guarantees that apply to every page the site serves

### Modified Capabilities

None.

## Impact

- **Code**: hosting configuration, headers file, email markup, test server
- **Dependencies**: `wrangler` as a development dependency
- **Repository owner**: connects the repository in the Cloudflare dashboard; no Cloudflare secret is stored in GitHub
