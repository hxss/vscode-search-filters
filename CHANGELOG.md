# Change Log

## [0.1.0] - 2026-12-17

### Added

- "Swap Include/Exclude" button on each pattern: turns the pattern off in its list and on in the opposite one, adding it there if missing.

### Changed

- Several settings changes in a row (e.g. a swap, which writes both lists) cause a single view refresh and search run.

## [0.0.2]

### Fixed

- Patterns stored in user settings could not be removed in a workspace. When a folder is open, the view now reads and writes workspace settings only.

## [0.0.1]

- Initial release: Filters view in the Search panel with "Files to include" / "Files to exclude" lists.
- Add, edit, remove and toggle patterns; search re-runs on every change.
- Patterns are stored in workspace settings (`searchFilters.include`, `searchFilters.exclude`).
