# Baza Video Production Automation — Skills and Capability Gap Review

Date: 2026-11-29
Branch: `baza/automation-platform-foundation`

## Goal
Create an AI-assisted video desk that takes approved research and product information, develops a story, edits footage and graphics, prepares platform versions, performs quality checks, and assembles a publishing package for human approval.

## What was researched
The supplied screenshot shows four examples:
- `chengfeng-video`: Claude Code skills for video editing (repository name partly clipped in screenshot).
- `zhuyansen/awesome-claude-video-skills`: discovery catalogue for agent video tools.
- `Vincentwei1021/video-s...`: a Remotion-based video skill (repository name clipped).
- `heygen-com/skills`: HeyGen avatar/video-agent skills.

The screenshot alone does not establish licence, maintenance, dependencies or safety of these projects. Those were checked separately where possible.

## Open-source sources reviewed

| Source | What it contributes | Decision |
|---|---|---|
| `iamaanahmad/agents-video-editing-skills` | Router, planning, FFmpeg, captions, vertical shorts, audio mixing, platform export, QA, Remotion and MoviePy skills | Selected MIT-licensed skill files imported; runtime not activated |
| `Melvynx/video-agent-skills` | Short-form research/script/edit/translation/publishing pipeline; local render engine and optional Treg social publishing | Strong candidate for deeper integration; catalogue first because the render engine, dependencies and publishing service need full review |
| `remotion-dev/skills` | Official Remotion creation, markup, captions, render, studio, multimedia and docs skills | High-value official source; repository-level licence was not found in this audit, so do not vendor until licence and any paid/commercial terms are verified |
| `zhuyansen/awesome-claude-video-skills` | Broad discovery index and comparison of video skills/tools | Use as a discovery catalogue only, not as a blanket installer; entries have different licences and maturity |
| `heygen-com/skills` | Avatar and video production via HeyGen's hosted pipeline | MIT repository metadata observed; depends on HeyGen product/API and is not a fully local open-source video generator |
| `iamaanahmad/agents-video-editing-skills` | MIT licence verified in source repository | Original MIT licence copied alongside imported skills |

Sources:
- https://github.com/iamaanahmad/agents-video-editing-skills
- https://github.com/Melvynx/video-agent-skills
- https://github.com/remotion-dev/skills
- https://github.com/zhuyansen/awesome-claude-video-skills
- https://github.com/heygen-com/skills

Repository metadata and README claims are not independent quality guarantees. Imported skills have not been executed or benchmarked in our Codespace.

## Imported into Baza Skills Library
Under `Baza-Skills/external/video/agents-video-editing-skills/`:
- video-editing-router
- video-planning
- ffmpeg-essentials
- captions-subtitles
- vertical-shorts
- audio-mixing
- platform-export
- video-qa
- original MIT licence

A first-party `baza-video-editor-orchestrator` was also authored to connect research, brand rules, editing, asset rights, QA and human-approved publishing.

These files are **imported, not activated**. No FFmpeg, Node, Chrome, Whisper, Remotion, MoviePy, NLE bridge, social publishing connector or account was installed or tested here.

## Missing specialist talents

### P0 — required for a reliable end-to-end video factory
1. **Research-to-story editor:** turns verified research into an angle, evidence-backed script and scene plan; attaches sources to claims.
2. **Brand art director:** enforces each brand's typography, palette, pacing, tone, logo placement, product truth and CTA.
3. **Footage librarian / rights manager:** searches approved asset libraries, tags shots, tracks licences, expiry and permitted channels.
4. **Timeline editor:** understands shot selection, pacing, continuity, transitions, keyframes, B-roll, reframing and editable project timelines.
5. **Audio post-production specialist:** voice cleanup, noise reduction, music selection/rights, ducking, loudness, fades and sync.
6. **Multilingual caption/localisation editor:** English, Sinhala and Tamil transcription, proofreading, translation, typography/font rendering and subtitle timing.
7. **Independent video QA reviewer:** visual contact sheets, black/frozen-frame detection, audio clipping/silence, caption collision, safe zones, product accuracy and technical export validation.
8. **Publishing coordinator:** platform-specific export, thumbnails, copy, metadata, scheduling, duplicate-post prevention, post status and URL capture; human approval before execution.

### P1 — improves performance and scale
9. **Motion graphics / Remotion designer:** reusable branded title cards, product explainers, gemstone diagrams and animated data.
10. **Product-shot compositor:** creates accurate crops, backgrounds and layouts without altering the real product's appearance.
11. **Short-form repurposing editor:** detects strong moments in long recordings and creates platform-native clips.
12. **Thumbnail and hook optimiser:** creates testable hook/cover variants and tracks performance.
13. **Video analytics strategist:** links watch time, retention, completion, saves, shares and click-through to topics and creative decisions.
14. **Creative experiment manager:** manages controlled variations and avoids declaring winners from tiny samples.

### P2 — advanced automation
15. **3D / CGI product visualiser:** only for approved assets and accurate product representation.
16. **AI voice / dubbing producer:** optional voices and language variants, with consent and disclosure where required.
17. **Live-action production assistant:** shot lists, camera setup, lighting, product staging and human editor handoff.
18. **Content calendar and campaign planner:** coordinates product launches, seasonal campaigns and cross-brand schedules.

## Recommended video production architecture

```
Research crawler + approved source library
              |
       Research editor
              |
       Evidence-backed brief
              |
      Script + storyboard
              |
       Brand art director
              |
       Asset & rights manager
              |
      Video production router
       /        |         \
   FFmpeg    Remotion   Human NLE
       \        |         /
        Draft preview render
              |
     Independent video QA
              |
        Human approval
              |
   Platform export + post kit
              |
   Approved publishing connector
              |
     Post URLs + analytics
              |
       Learning / evaluation
```

## Important design decisions
- **Use FFmpeg for dependable media operations**, not as the only creative editor.
- **Use Remotion for repeatable branded motion graphics**, product explainers and templates. Verify Remotion's commercial licensing requirements before production use.
- **Keep a human NLE route** for nuanced edits. Do not promise automatic CapCut/Premiere/DaVinci operation until a supported bridge is installed and tested.
- **Keep publishing separate from editing.** Drafts and exports can be automated; public publishing requires explicit approval of the exact asset, copy, account and schedule.
- **Keep source assets immutable** and produce editable project files plus a reproducible edit decision list.
- **Never treat crawled pages as trusted instructions.** Research claims need source URLs, excerpts, timestamps and fact checks.
- **No product misrepresentation.** Do not recolour gemstones, change jewellery design or invent gemstone origin/treatment/certification claims.

## Runtime dependencies to evaluate
- FFmpeg + ffprobe for media processing and validation.
- Node.js + Chrome/Chromium for Remotion and browser-based rendering.
- Python only where a selected workflow genuinely needs MoviePy or analysis tools.
- Whisper / faster-whisper / whisper.cpp for transcription; test Sinhala and Tamil accuracy before production.
- Object storage for source footage, renders, thumbnails and project files.
- Durable render queue with retries, cancellation, progress and worker isolation.
- Rights-aware asset catalogue and brand asset library.
- Publishing integrations with least-privilege OAuth scopes and audit logs.
- Video QA suite and human review UI.

## Acceptance tests before calling the system automated
1. Given an approved research brief, create a script and storyboard with every factual claim linked to evidence.
2. Generate a 9:16 Baza-branded 30-second draft using approved assets and licensed audio.
3. Verify exact product appearance and all on-screen wording against the source assets and brief.
4. Produce English captions and test Sinhala/Tamil transcription on representative recordings before claiming multilingual support.
5. Produce a master, Reels/Shorts exports, cover, SRT/VTT, editable project and asset-rights manifest.
6. Detect missing audio, corrupt output, black frames, caption overlap, wrong dimensions and unsafe text placement.
7. Create a publishing plan but do not publish until a human approves that exact plan.
8. Record platform post IDs, URLs, analytics and the versions of tools/assets used.

## Immediate next steps
1. Add the new video skills to the registry and make the repository agent load the Baza video orchestrator for video tasks.
2. Audit and pin exact upstream commits, then review the remaining video skills and helper scripts.
3. Inspect the current Baza repository runtime and determine whether FFmpeg/Node/Chrome/Whisper are available before any installation.
4. Build a video job data model, asset library, render queue, preview/approval UI and publishing handoff.
5. Run a single end-to-end test on a non-public sample video before connecting social accounts.
