# Architecture Overview

`devforge-kit` shares one pure ES module core across all three runtimes: the Node.js library API, the terminal CLI, and the zero-build interactive web app.

```mermaid
flowchart TD
  Core["src/core/* (errors, validate, bytes, sortKeys)"] --> Tools["src/tools/* (pure browser+Node utilities)"]
  Tools --> Index["src/index.js (library barrel)"]
  Tools --> Registry["src/registry.js + registrySearch.js"]
  Index --> CLI["bin/devforge.js + src/cli/*"]
  Registry --> CLI
  Tools --> Web["public/* (native ES module web UI)"]
  Registry --> Web
  Server["src/server.js"] --> Web
```

## Key Architectural Choices

1. **Zero external packages** — no `node_modules`, instant startup, small audit surface.
2. **No build step** — `src/server.js` serves `public/` and `/src/` with strict path-traversal guards so browsers load ES modules directly.
3. **Pure-JS SHA-256 & Web Crypto CSPRNG** — works identically on Node.js 20+ and browsers, even over plain `http://127.0.0.1`.
4. **Safe-by-default Markdown & JSON handling** — raw HTML is escaped before formatting, and `unflattenJson` blocks prototype-pollution keys (`__proto__`, `constructor`, `prototype`).
