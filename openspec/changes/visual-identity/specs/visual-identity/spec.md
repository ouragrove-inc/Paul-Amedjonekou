# Spec Delta

## Purpose

Makes the portfolio memorable while keeping it fast, legible and comfortable for every visitor, on any device.

## ADDED Requirements

### Requirement: The name forms a block
The home page SHALL set the two parts of the candidate's name on two lines that share the same left and right edges.

#### Scenario: Any screen size
- **WHEN** the home page is displayed on a phone or a desktop
- **THEN** both lines start and end within 2% of the same edges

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
- **THEN** the cloth drawings are not announced
