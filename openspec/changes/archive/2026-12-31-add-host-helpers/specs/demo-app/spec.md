# Spec Delta

## ADDED Requirements

### Requirement: Demo uses public host helpers
The demo SHALL read and mount generated screens through the public catalog host helpers. It MUST NOT keep a private payload reader or a private mount path for those screens.

#### Scenario: Sales page mounts through the public helper
- **WHEN** a user opens the sales demo page with the default recording
- **THEN** the page reads and mounts that recording through the public host helpers and still shows the sales layout
