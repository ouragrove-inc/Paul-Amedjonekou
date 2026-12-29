# Spec Delta

## MODIFIED Requirements

### Requirement: Scripts are blocked
Every page SHALL be served with a content security policy that allows no scripts and only same-origin styles, images and fonts.

#### Scenario: Injected script
- **WHEN** a script is added to a served page
- **THEN** the browser refuses to run it

#### Scenario: Normal page
- **WHEN** a visitor opens any page
- **THEN** its styles apply and the browser reports no policy violation
