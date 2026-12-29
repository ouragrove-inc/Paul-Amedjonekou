# Proposal

## Why

The site is a placeholder. Paul Amedjonekou is looking for a human resources internship, and a recruiter needs to see quickly who Paul is, what Paul can do and how to get in touch.

## What Changes

- Replace the placeholder with a one-page French profile that leads with the internship search.
- Add sections: profile, skills, education and experience, talks, contact.
- Add in-page navigation to those sections.
- Publish one approved email address as the only contact option.

Out of scope: photos, posters, a downloadable CV (it contains a phone number and address), social links, and a contact form.

## Capabilities

### New Capabilities

- `candidate-profile`: what the site tells recruiters about the subject, how accurately, and how they can make contact

### Modified Capabilities

None. `site-shell` and `visitor-privacy` still apply unchanged.

## Impact

- **Code**: home page, shared header, one new content data file, more tests
- **Dependencies**: Dependabot stops proposing major `@types/node` updates, which should follow the Node version in `.nvmrc`
- **Privacy**: an email address becomes public
