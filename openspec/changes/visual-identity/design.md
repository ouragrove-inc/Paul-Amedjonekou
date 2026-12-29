# Design

## Context

See proposal.md for motivation. The security policy forbids scripts and inline styles, no photos are allowed, and visitors are often on mobile data.

## Goals / Non-Goals

**Goals:**

- One memorable element, with calm layouts around it
- Visual ideas drawn from the candidate's own background

**Non-Goals:**

- Reproducing or naming a traditional cloth pattern: the drawing is original and claims no meaning

## Decisions

### Woven strips as the central image
The candidate's mother tongue is Éwé, a culture known for cloth sewn from narrow woven strips. The drawing uses that structure, with alternating blocks in neighbouring strips. **Alternative:** screen printing, which the candidate studied; it says less about origin.

### Inline SVG generated at build time
One component draws the cloth from a few shared blocks. No image request, sharp at any size, and it needs no exception in the policy.

### Anybody and Hanken Grotesk
Anybody varies in width from 50% to 150%, which lets both lines of the name fill the same measure. Hanken Grotesk stays neutral for reading. Only the Latin files are included.

### Timeline positions are classes
The policy blocks `style` attributes, so spans map to fixed CSS classes.

## Risks / Trade-offs

- [The candidate may not want this cultural reference] → They approve the design locally before it is merged
- [Late fonts could shift the name] → Fonts are preloaded and the opening clips overflow
