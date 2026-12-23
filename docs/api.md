# Library API Reference

All pure utilities are re-exported from the package entrypoint:

```js
import {
  formatJson,
  diffJson,
  csvToJson,
  encodeBase64Url,
  decodeJwt,
  sha256Hex,
  generateUuidV4,
  checkContrast,
  generatePalettes,
  describeCron,
  getNextCronRuns,
  testRegex,
  satisfiesSemver,
  parseChmod,
  renderMarkdownSafe,
  searchTools,
} from 'devforge-kit';
```

## Module Index

| Area | Modules | Key Exports |
|------|---------|-------------|
| Core | `core/errors`, `core/validate`, `core/bytes`, `core/sortKeys` | `ToolboxError`, `tryResult`, `assertString`, `utf8ByteLength`, `sortObjectKeys` |
| Text | `textCase`, `textStyle`, `slug`, `textStats`, `lines`, `textDiff`, `markdownToc` | `convertAllCases`, `toTitleCase`, `slugify`, `getTextStats`, `transformLines`, `diffLines`, `buildMarkdownToc` |
| Data | `jsonFormat`, `jsonCanonical`, `jsonFlatten`, `jsonDiff`, `csv`, `csvJson`, `queryString` | `parseJsonSafe`, `canonicalizeJson`, `flattenJson`, `unflattenJson`, `diffJson`, `parseCsv`, `csvToJson`, `parseUrlParts` |
| Encoding & Crypto | `base64`, `urlCodec`, `htmlEntities`, `byteCodec`, `jwt`, `hash`, `uuid`, `password` | `encodeBase64`, `escapeHtml`, `textToHex`, `decodeJwt`, `sha256Hex`, `fnv1a32Hex`, `generateUuidV4`, `generatePassword` |
| Color & CSS | `colorParse`, `colorSpace`, `wcag`, `colorRamp`, `palette`, `cssHelpers` | `convertColor`, `checkContrast`, `generateColorScale`, `generatePalettes`, `pxToRem`, `buildCssClamp` |
| Time & Numbers | `timestamp`, `duration`, `cronParse`, `cronDescribe`, `cronNext`, `radix`, `formatNumbers` | `convertTimestamp`, `parseDuration`, `parseCron`, `describeCron`, `getNextCronRuns`, `convertRadix`, `formatBytes` |
| Dev Reference | `regex`, `regexLibrary`, `semver`, `semverRange`, `httpStatus`, `chmod`, `markdownPreview` | `testRegex`, `escapeRegex`, `parseSemver`, `satisfiesSemver`, `lookupHttpStatus`, `parseChmod`, `renderMarkdownSafe` |
