# Design

## Context

See proposal.md for motivation. The site has one shared layout and strict tests for privacy, accessibility and small screens. The content comes from two CVs that disagree in places; the candidate's side confirmed the 2023–2026 degree dates, the internship goal and use of the CV email.

## Goals / Non-Goals

**Goals:**

- Text can be edited without touching page markup
- The first phone screen answers "who, what, how to contact"

**Non-Goals:**

- Multiple pages or a CMS
- Final portrait photography

## Decisions

### One page, one typed data file
All facts live in `src/data/profile.ts`, which CodeQL and the type checker cover. **Alternative:** Markdown collections, which add structure this amount of text does not need.

### Section navigation in the header, through a slot
The home page passes its navigation to the layout, so the 404 page does not show links that lead nowhere. It wraps on small screens, avoiding a menu script.

### Talks limited to solo sessions
Only the two online sessions announced with the candidate as sole speaker are listed, with neutral titles. Sessions promoting a business opportunity are left out because they distract from the internship goal.

### Plain email link
A `mailto:` link needs no server or third party. **Alternative:** a form, which needs one or the other. Hiding the address from bots would break it without JavaScript.

## Risks / Trade-offs

- [The public email will attract spam] → Accepted; the address can be changed in one place
- [Talk dates come from announcements] → Remove any session the candidate says did not happen
