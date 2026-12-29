# Design

## Context

See proposal.md for motivation. The security policy forbids scripts and inline styles, no photos are allowed, and visitors are often on mobile data.

## Goals / Non-Goals

**Goals:**

- One memorable element, glass lying on cloth, with calm layouts around it
- Visual ideas drawn from the candidate's own background

**Non-Goals:**

- Reproducing or naming a traditional cloth pattern: the drawing is original and claims no meaning

## Decisions

### Woven strips as the central image
The candidate's mother tongue is Éwé, a culture known for cloth sewn from narrow woven strips. The drawing uses that structure, with alternating blocks in neighbouring strips. Each strip keeps one dominant colour, so it stays a clean band of light when blurred, and dark strips give the eye rest. **Alternative:** screen printing, which the candidate studied; it says less about origin.

### Inline SVG generated at build time
One component draws the cloth from a few shared blocks and repeats them as patterns. No image request, sharp at any size, and it needs no exception in the policy.

### Glass only where something floats
Glass covers the link bar, the opening and the contact block. The cloth stays sharp around each pane and dissolves behind it, which is what makes it read as glass. Glass is rounded and everything cut from cloth or colour is square, so the shape tells them apart. **Alternative:** glass cards in every section; they would have nothing to blur over plain white, and would cost speed.

### The tint carries legibility, not the blur
White text passes AA on the indigo tint even over pure white. Blur then only removes distraction, so a browser that skips it still shows readable text.

### A drawn rim instead of a refraction filter
Only Chromium bends a backdrop with an SVG filter, and Firefox can drop the whole effect. The rim is a second, shifted copy of the cloth, masked to a thin ring with a highlight. It looks the same in every engine and needs no exception in the policy. **Alternative:** `backdrop-filter: url()` with fallbacks; more code for one engine.

### Solid by default, clear when supported
The base style is opaque. A feature query makes it clear, and a later query returns it to solid for reduced transparency and forced colours. That order matters: browsers that do not know the transparency preference treat any test of it as false.

### One row of links on phones
The bar stays on screen in a single row that scrolls sideways, with a fade at the edge. When a link gets keyboard focus the row wraps, because browsers do not scroll a half-visible link into view. **Alternative:** two rows; they take twice the height of a small screen.

### Anybody and Hanken Grotesk
Anybody varies in width from 50% to 150%, which lets both lines of the name fill the same measure. Hanken Grotesk stays neutral for reading. Only the Latin files are included.

### Timeline positions are classes
The policy blocks `style` attributes, so spans map to fixed CSS classes.

## Risks / Trade-offs

- [The candidate may not want this cultural reference] → They approve the design locally before it is merged
- [Blur is slow on weak phones] → At most two blurred surfaces are on screen, with a radius of 14 pixels or less, and the cloth does not move on small screens
- [Links past the edge of a phone screen may be missed] → The fade shows there are more, and the contact button is in the opening
- [Late fonts could shift the name] → Fonts are preloaded and the opening clips overflow
