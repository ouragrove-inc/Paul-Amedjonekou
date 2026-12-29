# Proposal

## Why

The site is accurate and secure but looks generic. A candidate competing for an internship needs a page people remember, without losing speed, accessibility or privacy.

## What Changes

- Introduce a visual identity based on woven strip cloth: indigo, royal blue, gold, madder red and cool white.
- Set the name as a woven block: two lines of different letter widths that share both edges.
- Show education on a 2023–2026 timeline.
- Give each section its own layout and use full-width colour for the opening, talks and contact.
- Self-host two typefaces and allow same-origin fonts in the security policy.
- Animate the cloth once on load, unless the visitor prefers reduced motion.

Out of scope: photos, new biographical content, JavaScript.

## Capabilities

### New Capabilities

- `visual-identity`: what the design must preserve for every visitor: legibility, light weight, optional motion and honest visuals

### Modified Capabilities

- `secure-delivery`: the content policy also allows same-origin fonts

## Impact

- **Code**: all page markup and styles, one drawing component, structure of the content data
- **Dependencies**: two font packages
- **Page weight**: grows by about 100 KB of fonts, cached after the first visit
