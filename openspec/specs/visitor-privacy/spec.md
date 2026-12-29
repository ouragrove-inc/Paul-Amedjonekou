# visitor-privacy Specification

## Purpose
Protects both visitors and the portfolio's subject by limiting third-party requests, tracking, and the personal details the site reveals.

## Requirements

### Requirement: No third-party requests on load
Pages SHALL load all fonts, styles, scripts and images from the site's own origin.

#### Scenario: Page load
- **WHEN** a visitor loads any page
- **THEN** no request is made to another origin

### Requirement: No tracking storage
The site SHALL NOT set cookies or store visitor identifiers on the device.

#### Scenario: First visit
- **WHEN** a visitor loads any page for the first time
- **THEN** no cookie, local storage or session storage entry is created

### Requirement: Private contact details stay private
Published pages SHALL NOT contain a phone number or home address for the subject.

#### Scenario: Inspecting published pages
- **WHEN** the published files are searched for telephone links and Togolese phone numbers
- **THEN** none are found
