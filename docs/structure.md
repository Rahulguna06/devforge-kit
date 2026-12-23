# Module Structure

```text
devforge-kit/
  bin/devforge.js       # Executable CLI entrypoint
  docs/                 # Guides and API documentation
  public/               # Zero-build static interactive web app
  src/
    core/               # Shared validation, errors, bytes, sorting
    tools/              # Pure browser- and Node-compatible tool modules
    cli/                # Argument parser, formatting, and command handlers
    registry.js         # Tool metadata catalog and fuzzy search
    server.js           # Zero-dependency local HTTP static server
    index.js            # Public library barrel export
  tests/                # node:test unit and integration test suites
```

## Design Principles

- Pure functions in `src/tools/` never mutate caller input.
- Invalid inputs throw `ToolboxError` with a stable machine-readable `code`.
- The web app imports the exact same ES modules used by Node.js and the CLI.
