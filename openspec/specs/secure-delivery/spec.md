# secure-delivery Specification

## Purpose
Protects visitors by making sure every page carries strict security headers, while content and contact details stay usable.

## Requirements

### Requirement: Scripts are blocked
Every page SHALL be served with a content security policy that allows no scripts and only same-origin styles and images.

#### Scenario: Injected script
- **WHEN** a script is added to a served page
- **THEN** the browser refuses to run it

#### Scenario: Normal page
- **WHEN** a visitor opens any page
- **THEN** its styles apply and the browser reports no policy violation

### Requirement: Pages cannot be framed
Every page SHALL tell browsers not to display it inside another site.

#### Scenario: Embedding attempt
- **WHEN** a page is served
- **THEN** its policy forbids all frame ancestors

### Requirement: Browsers get safe defaults
Every page SHALL require HTTPS on later visits, disable content type guessing, limit referrer details, and disable camera, microphone and location access.

#### Scenario: Response headers
- **WHEN** the home page or the error page is served
- **THEN** the response contains a header for each of these protections

### Requirement: Unknown addresses return an error status
The site SHALL return status 404 with the French error page for unknown addresses.

#### Scenario: Unknown address
- **WHEN** a visitor requests an address that does not exist
- **THEN** the status is 404 and the French error page is shown

### Requirement: Email stays readable
The contact email SHALL be marked so the host does not obfuscate it.

#### Scenario: Host obfuscation enabled
- **WHEN** the host's email obfuscation feature is active
- **THEN** the served page still contains the plain email address
