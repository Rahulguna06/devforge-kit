# Changelog

## [1.1.0] — 2026-12-31

### Added
- Re-exported 12 new zero-dependency utility modules from `src/index.js` (`#1`–`#12`):
  - `base32.js` — RFC-4648 Base32 encoder/decoder
  - `cidr.js` — IPv4 integer conversion and CIDR subnet calculator
  - `morse.js` — International Morse code encoder/decoder
  - `roman.js` — Canonical Roman numeral converter (1–3999)
  - `units.js` — Length, mass, and temperature unit converter
  - `envCodec.js` — `.env` parser and serializer
  - `ini.js` — INI config parser and serializer
  - `wordWrap.js` — Word wrap and common-indent dedent helpers
  - `cronPresets.js` — Curated 5-field cron schedule presets
  - `colorBlindness.js` — Color-vision deficiency simulation matrices
  - `stats.js` — Descriptive statistics (`min`, `max`, `mean`, `median`, `stdDev`)
  - `posixPath.js` — POSIX path normalize, join, and extension helpers
- Expanded `node:test` coverage to **52 passing tests**.

## [1.0.0] — 2026-12-23

### Added
- Shared core validation, `ToolboxError`, `tryResult`, UTF-8 byte helpers, and deterministic key sorting.
- Text & Markdown utilities: case converters, title/sentence/toggle case, transliterating slugifier, text statistics, line transforms, LCS line diff, heading/TOC extractor, and safe Markdown previewer.
- Data utilities: line/column JSON parser, formatter, canonicalizer, flatten/unflatten (with prototype-key guard), structural JSON diff, RFC-4180 CSV codec, CSV↔JSON converter, and URL/query string parser.
- Encoding & security utilities: UTF-8 Base64/Base64URL, strict URL codec, HTML entities, hex/binary codec, JWT decoder, pure-JS SHA-256 & FNV-1a hashes, CSPRNG UUID v4 generator, and password/passphrase generator.
- Color & CSS utilities: HEX/RGB/HSL/HSV converter, WCAG 2.1 contrast checker, 9-step shade ramp, harmonious palettes, `pxToRem`, `clamp()`, and `box-shadow` builders.
- Time, cron & number utilities: timestamp converter with relative labels, duration parser/formatter, 5-field cron parser/describer/next-run previewer, BigInt radix converter, and byte/SI formatters.
- Dev reference utilities: regex tester with pattern library, SemVer parser/comparator/bumper/range matcher, HTTP status catalog, and Unix chmod converter.
- Zero-dependency CLI (`bin/devforge.js`) with stdin support and `NO_COLOR` handling.
- Zero-build interactive web app with dark/light theme, fuzzy search, pinned favorites, localStorage persistence, hash routing, and keyboard shortcuts.
- `node:test` test suite covering core, tools, API, CLI, static HTTP server security, and web panel coverage.
- GitHub Actions CI matrix running on Node.js 22 and 24.

### Fixed
- Avoided IEEE-754 half-way truncation in `formatCompactNumber` and `formatBytes`.
- Skipped trailing blank rows cleanly in `csvToJson`.
