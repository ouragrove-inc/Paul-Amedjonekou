# Spec Delta

## Purpose

Makes the portfolio memorable while keeping it fast, legible and comfortable for every visitor, on any device.

## ADDED Requirements

### Requirement: The name forms a block
The home page SHALL set the two parts of the candidate's name on two lines that share the same left and right edges.

#### Scenario: Any screen size
- **WHEN** the home page is displayed on a phone or a desktop
- **THEN** both lines start and end within 2% of the same edges

### Requirement: Text on glass is legible
Text on a glass surface SHALL have a contrast of at least 4.5:1 against every point behind it, whatever passes behind the glass.

#### Scenario: Scrolling the page
- **WHEN** a visitor scrolls any page from top to bottom on a phone, tablet or desktop
- **THEN** all text on glass keeps a contrast of at least 4.5:1

#### Scenario: Extreme backgrounds
- **WHEN** pure white or pure black is behind the glass
- **THEN** its text still has a contrast of at least 4.5:1

### Requirement: Glass has a solid form
Glass surfaces SHALL be opaque where background blur is not supported, and for visitors who prefer reduced transparency or use forced colours.

#### Scenario: Reduced transparency
- **WHEN** a visitor who prefers reduced transparency opens the site
- **THEN** glass surfaces are opaque and not blurred

#### Scenario: No support for blur
- **WHEN** the browser does not support background blur
- **THEN** glass surfaces are opaque

### Requirement: Glass stays affordable
At most two blurred surfaces SHALL be on a phone screen at once, each with a blur radius of at most 16 pixels.

#### Scenario: Scrolling on a phone
- **WHEN** a visitor scrolls the home page on a phone
- **THEN** no more than two blurred surfaces are visible at any point

### Requirement: The link bar never hides focus
The floating link bar SHALL NOT cover the element that has keyboard focus.

#### Scenario: Keyboard navigation
- **WHEN** a visitor moves through every link with the keyboard, forwards or backwards
- **THEN** each focused link is visible

### Requirement: Education is shown on a true timeline
Each education entry SHALL span the years it covers on a shared scale and SHALL also state its period as text.

#### Scenario: Overlapping studies
- **WHEN** a visitor looks at the education entries
- **THEN** the 2024–2025 training appears inside the 2023–2026 degree

### Requirement: Motion is optional
Decorative motion SHALL play at most once and SHALL NOT play for visitors who prefer reduced motion.

#### Scenario: Reduced motion
- **WHEN** a visitor who prefers reduced motion opens the site
- **THEN** no animation runs

### Requirement: Pages stay light
The home page SHALL transfer less than 200 KB in total on a first visit.

#### Scenario: First visit
- **WHEN** the home page loads with an empty cache
- **THEN** all responses together are smaller than 200 KB

### Requirement: Decoration is silent
Decorative drawings SHALL be hidden from assistive technology.

#### Scenario: Screen reader
- **WHEN** a screen reader reads the page
- **THEN** the cloth and glass drawings are not announced
