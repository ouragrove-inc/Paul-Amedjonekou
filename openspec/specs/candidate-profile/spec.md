# candidate-profile Specification

## Purpose
Lets recruiters understand the candidate's goal, background and abilities within a minute, trust what they read, and make contact.

## Requirements

### Requirement: The internship goal comes first
The home page SHALL state, before any other section, that the candidate is looking for a human resources internship.

#### Scenario: Recruiter opens the site on a phone
- **WHEN** the home page loads at 360 by 640 pixels
- **THEN** the candidate's name, the internship goal and a contact link are visible without scrolling

### Requirement: Background is presented in sections
The home page SHALL present profile, skills, education and experience, talks, and contact as separate headed sections.

#### Scenario: Scanning the page
- **WHEN** a visitor lists the page's level-two headings
- **THEN** each of the five sections appears once

### Requirement: Sections are reachable from the navigation
The home page SHALL provide a labelled navigation whose links each lead to an existing section.

#### Scenario: Jumping to a section
- **WHEN** a visitor activates a navigation link
- **THEN** the matching section is brought into view

### Requirement: Claims match the source CV
The page SHALL describe partial knowledge as partial and SHALL omit any detail the candidate has not confirmed.

#### Scenario: Basic knowledge
- **WHEN** the page mentions payroll, labour law or English
- **THEN** it describes them as basic or elementary

#### Scenario: Unknown dates
- **WHEN** the dates of an experience are not confirmed
- **THEN** the experience appears without dates and without placeholder text

### Requirement: Visitors can make contact by email
The page SHALL provide the approved email address as visible text that opens a new message.

#### Scenario: Contacting the candidate
- **WHEN** a visitor activates the email link
- **THEN** their mail application opens a message addressed to the approved address

### Requirement: Only the candidate is identified
The page SHALL NOT show photos or name any other person.

#### Scenario: Talks held with other speakers
- **WHEN** a talk is listed
- **THEN** only its title, date and format are shown
