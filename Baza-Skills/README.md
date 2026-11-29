# Baza Development Skills Library

A curated, versioned catalogue of specialist instructions and tools for coding agents working in this repository.

## Goals
- Keep reusable agent skills discoverable in one place.
- Track upstream source, version, licence, install method and compatibility.
- Prefer upstream-maintained skill packages; avoid silently copying or modifying their contents.
- Keep project-specific Baza guidance separate from third-party skill code.
- Require review before installing executable tools, dependencies or scripts.

## Structure
- `registry/skills.json`: machine-readable catalogue.
- `catalog/`: human-readable skill summaries and activation guidance.
- `local/`: first-party Baza-authored skills.
- `installed/`: vendored skills only when their licence and update process permit it.

## Add a skill
1. Identify its official upstream repository and exact skill folder.
2. Review its README, SKILL.md, licence, dependencies, install scripts and security notes.
3. Add an entry to `registry/skills.json` with source URL, pinned ref/commit, licence, compatible agents, install command and status.
4. For a remote skill, use its documented installer or reference its source; do not claim it is active until installed in the target agent environment.
5. Test that the intended agent discovers the skill and can follow its instructions.
6. Record the verification date and any required credentials (never store secret values).

## Safety rules
- Never commit API keys, tokens, passwords, .env files or customer data.
- Treat skills as untrusted code until reviewed. A SKILL.md may instruct an agent to run commands or access files.
- Pin upstream versions/commits for reproducibility.
- Check licences before vendoring or redistributing.
- Do not install a skill globally unless explicitly needed.
- Keep publishing in review mode; no skill may bypass human approval for public content.

## Current status
The library framework and initial catalogue are being established. A catalogue entry does not mean the skill has been installed or activated in ChatGPT. Agent-specific installation is a separate step.
