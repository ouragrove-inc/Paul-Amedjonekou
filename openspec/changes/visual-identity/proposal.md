# Proposal

## Why

The site is accurate and secure but looks generic. A candidate competing for an internship needs a page people remember, without losing speed, accessibility or privacy.

## What Changes

- Introduce a visual identity based on woven strip cloth: indigo, royal blue, gold, madder red and cool white.
- Lay three sheets of glass over the page: the opening and the contact block, each resting on cloth, and a link bar that stays on screen.
- Set the name as a woven block: two lines of different letter widths that share both edges.
- Show education on a 2023–2026 timeline.
- Give each section its own layout. Cloth fills the opening and contact, gold fills the talks, and the sections between them stay plain.
- Self-host two typefaces and allow same-origin fonts in the security policy.
- Drop the cloth into place once on load, on large screens only and never for visitors who prefer reduced motion.
- Turn the glass solid where blur is unsupported or the visitor asks for less transparency or forced colours.

Out of scope: photos, new biographical content, JavaScript.

## Capabilities

### New Capabilities

- `visual-identity`: what the design must preserve for every visitor: legibility on glass, light weight, optional motion and honest visuals

### Modified Capabilities

- `secure-delivery`: the content policy also allows same-origin fonts

## Impact

- **Code**: all page markup and styles, drawing and glass components, structure of the content data
- **Dependencies**: two font packages
- **Page weight**: grows by about 100 KB of fonts, cached after the first visit
