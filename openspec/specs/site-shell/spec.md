# site-shell Specification

## Purpose
Defines the structure and baseline behaviour every page of the portfolio shares, so visitors get a consistent, readable and accessible French site on any device.

## Requirements

### Requirement: Home page identifies the subject
The site SHALL serve a home page whose only level-one heading contains the name "Paul Amedjonekou".

#### Scenario: Visitor opens the site
- **WHEN** a visitor opens the root address
- **THEN** the page shows exactly one level-one heading containing "Paul Amedjonekou"

### Requirement: Pages declare French
Every page SHALL declare French as its language and SHALL have a non-empty French title and description.

#### Scenario: Screen reader or search engine reads a page
- **WHEN** any page is loaded
- **THEN** its document language is `fr`
- **AND** it has a non-empty title and meta description

### Requirement: Pages share landmarks
Every page SHALL provide one header, one main region and one footer.

#### Scenario: Navigating by landmarks
- **WHEN** a screen reader user lists the landmarks of any page
- **THEN** one banner, one main and one content information landmark are present

### Requirement: Keyboard users can skip to content
Every page SHALL offer a skip link as its first focusable element, and it SHALL be visible when focused.

#### Scenario: Skipping the header
- **WHEN** a keyboard user presses Tab once on a newly loaded page and activates the focused link
- **THEN** focus moves to the main region

### Requirement: Layout adapts to small screens
Pages SHALL be readable without horizontal scrolling at viewport widths of 320 pixels and above.

#### Scenario: Small phone
- **WHEN** a page is displayed at 320 pixels wide
- **THEN** no horizontal scrolling is needed to read it

### Requirement: Text is legible
Body text SHALL have a contrast ratio of at least 4.5:1 against its background.

#### Scenario: Reading body text
- **WHEN** body text is displayed in any supported colour scheme
- **THEN** its contrast ratio is at least 4.5:1

### Requirement: Unknown addresses show a helpful page
The site SHALL include a French error page for unknown addresses, with a link to the home page.

#### Scenario: Broken link
- **WHEN** a visitor opens an address that does not exist
- **THEN** a French "page not found" message is shown with a link to the home page

### Requirement: Content works without scripts
All page content and links SHALL remain available when JavaScript is disabled.

#### Scenario: JavaScript disabled
- **WHEN** a visitor loads any page with JavaScript disabled
- **THEN** all text is readable and all links work
