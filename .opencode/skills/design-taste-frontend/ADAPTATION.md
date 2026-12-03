# Adaptation for OpenCode

Upstream: https://github.com/Leonxlnx/taste-skill
Version: 2.5.1
Commit: `952435f63acece7d2fcb4b4d3c1786c1c43603e0`
License: MIT

## What changed

The upstream `SKILL.md` declares a Claude Code `Stop` hook that runs `scripts/gate.mjs` after a session. OpenCode does not execute Claude Code hooks, and the hook command depends on `CLAUDE_SKILL_DIR`, `CLAUDE_PLUGIN_ROOT` and `CLAUDE_PROJECT_DIR`. The `hooks` block was removed from the frontmatter and replaced with an `opencode/adapted` metadata note.

Everything else, including the full instructions, references, scripts, library and licensed stand-in photography, is unchanged.

## How to run the gate in OpenCode

From the project root, with Node 22+ and Chrome/Edge installed:

```powershell
node .opencode/skills/design-taste-frontend/scripts/gate.mjs --help
node .opencode/skills/design-taste-frontend/scripts/gate.mjs
```

The exact arguments depend on the build. Run `--help` first. The `/web-review` command and the `design-reviewer` agent know this path.

## Notes

- The skill is large because it ships licensed stand-in photography and the checker assets. Activation copies it into the project so the paths in the skill remain relative and portable.
- The skill expects a browser at 1440, 1024, 768 and 390 widths. Use the same viewports as the Web Studio QA matrix.
- If the project has its own art direction in `DESIGN.md`, that direction wins. This skill is a quality bar, not a mandatory visual identity.
