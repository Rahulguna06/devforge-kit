# CLI Usage Guide

Run commands directly with Node.js:

```bash
node ./bin/devforge.js <command> [args]
```

Or link globally:

```bash
npm link
devforge help
```

## Examples

```bash
# List or search available tools
devforge list
devforge search wcag

# Text & cases
devforge case "myApi_endpoint-v2"
devforge slug "Café & Crème Brûlée!"
devforge diff old.txt new.txt

# Data formats (supports piped stdin)
echo '{"b":1,"a":2}' | devforge json format --sort
devforge json diff left.json right.json
cat users.csv | devforge csv to-json
devforge query parse "?q=dev&tag=js&tag=cli"

# Encoding & security
devforge base64 encode "hello world"
devforge base64 encode --url "a+b/c"
devforge jwt "<header>.<payload>.<sig>"
devforge hash "abc"
devforge uuid --count=5
devforge password --length=24
devforge passphrase --words=5

# Color & WCAG accessibility
devforge color "#38bdf8"
devforge contrast "#0f172a" "#f8fafc"
devforge palette "#2563eb"

# Time, cron, radix, SemVer, chmod
devforge time 1700000000
devforge cron "*/15 9-17 * * MON-FRI" --next=5
devforge base ff --from=16
devforge semver 1.4.2 satisfies "^1.2.0"
devforge chmod 755

# Launch the interactive local web app
devforge serve --port=4173
```
