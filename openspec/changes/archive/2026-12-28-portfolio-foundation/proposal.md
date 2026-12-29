# Proposal

## Why

The repository has security checks but no site. Paul Amedjonekou needs a French-language portfolio, and it needs a tested, lightweight base before real content is added.

## What Changes

- Add a static site with one French page containing Paul's name and a short neutral introduction.
- Add a shared page layout: header, main content, footer, and a skip link.
- Add a French "page not found" page.
- Add design tokens for colours, type and spacing, so later pages look consistent.
- Add a CI check for formatting, types, build and page tests on every pull request.
- Extend Dependabot to npm packages.

Out of scope, each planned as its own later change:

- **Content**: profile, education, skills, talks, photos and contact options
- **Quality**: Lighthouse budgets, full accessibility audit, social previews
- **Launch**: hosting, domain and security headers

## Capabilities

### New Capabilities

- `site-shell`: the common page structure, language, navigation aids, responsive behaviour and error page shared by the whole site
- `visitor-privacy`: what the site may load from third parties, store on a visitor's device, or reveal about its subject

### Modified Capabilities

None.

## Impact

- **Code**: new site source, tests and package files at the repository root
- **Dependencies**: first npm packages, so Trivy, the SBOM and dependency review start covering real packages
- **CI**: one new workflow; its check should become required on `main` once it has passed
- **Repository owner**: must update the live ruleset in GitHub settings, because the JSON file does not apply itself
