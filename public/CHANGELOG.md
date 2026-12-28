# Move Protocol changelog

## 2027-01-01

First versioned revision, following the unversioned 2026-05-02 draft.

- Decision logs keep the proposal and its resolution. Subjects (about) link Moves to the Life Map.
- Multi-axis visual boards use native_view. Quick actions (quick_actions) suggest replies. resolve_label names the button and has_on_resolve signals a callback.
- Copy scrubbing removes internal identifiers. Field caps limit titles to 120 characters, ledes to 500, context to 1500 and options to 280.
- Added images (aliases gallery and image_group), info, row and column. Comparisons can use before_image or after_image. The obsolete confirmation block was removed.
- Ordinary statuses remain open. Owner approval sends restrict resolutions. Only made fires resolve callbacks.
- Unversioned Moves still validate: protocol_version is optional and additionalProperties stays true.
