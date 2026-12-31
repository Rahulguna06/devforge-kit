# devforge-kit

Zero-dependency developer toolbox combining a **pure ES module library**, a **command-line interface**, and a **local interactive web app** — powered only by Node.js 20+ and native browser APIs.

## Quickstart

```bash
# Run the full test suite
npm test

# Launch the interactive web app on http://127.0.0.1:4173
npm start

# Use the CLI directly
node ./bin/devforge.js help
node ./bin/devforge.js case "hello_world-now"
node ./bin/devforge.js contrast "#0f172a" "#f8fafc"
node ./bin/devforge.js cron "*/15 9-17 * * MON-FRI" --next=3
```

## Tool Matrix (21 Interactive Tools)

| Category | Tools |
|----------|-------|
| **Data** | JSON Formatter / Canonicalizer, JSON Diff, CSV ↔ JSON, URL & Query Parser |
| **Text** | Case Converter, Slug Generator, Text Stats & Line Tools, Unified Line Diff |
| **Encoding & Security** | Base64 / Base64URL / URL / HTML Codec, JWT Decoder, SHA-256 & FNV-1a Hash, UUID v4 & Password/Passphrase Generator |
| **Color & CSS** | Color Converter & Palettes, WCAG 2.1 Contrast Checker, CSS `rem` / `clamp()` / `box-shadow` |
| **Time & Numbers** | Unix / ISO Timestamp Converter, Duration Parser, 5-Field Cron Explainer & Next Runs, BigInt Radix & Byte/SI Formatters |
| **Dev Reference** | Regex Tester & Presets, SemVer Checker & Range Matcher, HTTP Status Lookup, Unix Chmod Calculator, Safe Markdown Preview & TOC |
| **Library Utilities (v1.1.0)** | RFC-4648 Base32, IPv4/CIDR Subnet Calculator, Morse Code, Roman Numerals, Length/Mass/Temp Units, `.env` & INI Codecs, Word Wrap & Dedent, Cron Presets, Color-Blindness Simulator, Descriptive Stats, POSIX Path Helpers |

## Library Example

```js
import { formatJson, sha256Hex, checkContrast, describeCron } from './src/index.js';

console.log(formatJson('{"b":1,"a":2}', { sortKeys: true }));
console.log(sha256Hex('abc'));
console.log(checkContrast('#000000', '#ffffff')); // { ratio: 21, grade: 'AAA', ... }
console.log(describeCron('30 8 * * MON-FRI'));
```

## Documentation

- [CLI Usage Guide](./docs/cli.md)
- [Library API Reference](./docs/api.md)
- [Architecture Overview](./docs/architecture.md)
- [Module Structure](./docs/structure.md)
- [Changelog](./CHANGELOG.md)
- [Contributing](./CONTRIBUTING.md)

## License

MIT © 2026 Rahul G
