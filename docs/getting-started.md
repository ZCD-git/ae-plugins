# Getting Started

## Project Structure

```
ae-plugins/
├── src/
│   ├── effects/     # Scripts that apply or modify effects on layers
│   ├── panels/      # ScriptUI dockable panels
│   └── shared/      # Shared utilities imported by other scripts
├── build/           # Compiled/processed output (git-ignored)
├── dist/            # Distributable packages (git-ignored)
├── docs/            # Documentation
└── scripts/         # Build tooling
```

## Installing a Script in After Effects

1. Copy a `.jsx` file from `src/panels/` to:
   - **Windows:** `C:\Program Files\Adobe\Adobe After Effects <version>\Support Files\Scripts\ScriptUI Panels\`
   - **Mac:** `/Applications/Adobe After Effects <version>/Scripts/ScriptUI Panels/`
2. Restart After Effects (or use **File > Scripts > Run Script File** for one-off scripts).

## Development Tips

- Use `app.beginUndoGroup("Name")` / `app.endUndoGroup()` around all layer changes.
- `#include` lets you share code across scripts (ExtendScript only).
- Test scripts via **File > Scripts > Run Script File** without restarting AE.
