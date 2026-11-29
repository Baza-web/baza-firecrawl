# Baza Development Skills Library — Repository Research Snapshot

Research date: 2026-11-29
Target branch: `baza/automation-platform-foundation`
Purpose: identify high-signal agent skills for Baza's software development, automation, SEO, ecommerce and product platforms.

## Research sources

- The Skill Leaderboard (daily repository/skill ranking): https://www.skillleaderboard.com/
- LinklyAI Best Skills (Top 100 worth-installing list and top repositories): https://github.com/LinklyAI/best-skills
- Curated GitHub agent-skill repository index: https://github.com/Abdalkaderdev/awesome-coding-agent-skills
- Agent Skills ecosystem ranking and methodology: https://proskills.dev/state-of-agent-skills

Rankings and star counts change frequently. GitHub stars indicate attention, not quality, safety, compatibility or permission to redistribute. This is a dated research snapshot, not a permanent ranking.

## High-ranking repositories considered

The public leaderboard surfaced these prominent repositories in its upper ranks: mattpocock/skills, obra/superpowers, multica-ai/andrej-karpathy-skills, anthropics/skills, DietrichGebert/ponytail, nextlevelbuilder/ui-ux-pro-max-skill, Graphify-Labs/graphify, garrytan/gstack, JuliusBrussee/caveman, Leonxlnx/taste-skill, addyosmani/agent-skills, pbakaus/impeccable, tt-a1i/archify, Egonex-AI/Understand-Anything, heygen-com/hyperframes, ComposioHQ/awesome-claude-skills, cloudflare/security-audit-skill, mvanhorn/last30days-skill, cathrynlavery/diagram-design, coreyhaines31/marketingskills, Nutlope/hallmark, emilkowalski/skills, K-Dense-AI/scientific-agent-skills, sickn33/agentic-awesome-skills, vercel-labs/agent-skills, AgriciDaniel/claude-seo, alirezarezvani/claude-skills, openai/skills, phuryn/pm-skills, JimLiu/baoyu-skills, OthmanAdi/planning-with-files, trailofbits/skills, muratcankoylan/Agent-Skills-for-Context-Engineering and Jeffallan/claude-skills.

A wider top-100 ranking and ecosystem indexes were also consulted to discover repositories beyond the initial shortlist. Not every repository was imported: many are applications, registries, curated link lists, narrow domain packs, or contain skills that need additional license/security review.

## New imported skills in this pass

40 selected SKILL.md files imported from 12 upstream repositories:

| Upstream | Selected skills | Why selected |
|---|---:|---|
| obra/superpowers | 8 | Requirements, planning, TDD, debugging, verification and code review |
| addyosmani/agent-skills | 7 | Spec-first delivery, incremental implementation, security, performance, frontend, API and observability |
| vercel-labs/agent-skills | 3 | React performance, web design review and composition patterns |
| Graphify-Labs/graphify | 1 | Codebase knowledge graph |
| cloudflare/security-audit-skill | 1 | Evidence-led security audits |
| AgriciDaniel/claude-seo | 4 | Technical/ecommerce SEO, GEO and content briefs |
| coreyhaines31/marketingskills | 4 | Content strategy, CRO, analytics and competitor research |
| OthmanAdi/planning-with-files | 1 | Persistent task plans and progress |
| muratcankoylan/Agent-Skills-for-Context-Engineering | 3 | Context optimization, multi-agent patterns and harness engineering |
| phuryn/pm-skills | 4 | PRDs, prioritisation, SQL analytics and delivery review |
| tt-a1i/archify | 2 | Architecture visualisation and codebase simplification |
| JimLiu/baoyu-skills | 2 | Article illustration and infographic workflows |

## Licensing and safety

- MIT and Apache-2.0 source licence files were preserved under `Baza-Skills/external/_licenses/` for the corresponding imported collections.
- The Vercel skills were imported but marked `imported-quarantined` because a root licence was not located during this research pass. Do not activate or redistribute them until licence terms are confirmed.
- The Trail of Bits collection is AGPL/CC BY-SA-related and was reviewed as a candidate only; it was not copied in this batch.
- The anbeime/skill collection was excluded because its CC BY-NC-4.0 terms are not appropriate for a commercial library without separate permission.
- All imported instructions are untrusted third-party content until reviewed. Scripts, shell commands, network calls, secrets access, package installation and publishing must be separately inspected and approved.
- Preserve upstream attribution and license notices. Pin exact upstream commit SHAs before production release.

## Activation status

All newly imported skills are catalogued as imported, not activated. The library is not yet installed into a coding-agent runtime. Compatibility, frontmatter validation, dependency checks, security review and representative task tests remain.

## Next audit priorities

1. Resolve licence and compatibility for quarantined items.
2. Review official vendor skill collections and avoid duplicate skills already present.
3. Import only additional high-value backend, database, DevOps, testing and AI-agent skills after reviewing their contents and licences.
4. Build automated checks for skill metadata, duplicate names, unsafe commands, source commit pins and licence presence.
5. Configure the selected agent runtime to discover the approved library subset.
