# Baza AI Team — Operating Model

Status: architecture and role definitions only. No autonomous agents, external account connections, scheduled jobs or production deployment have been activated.

## Mission
Build a coordinated AI workforce for Baza's web development and organic-growth platform. The team researches, plans, creates, checks and reports. It must not publish public content, spend money, change live stores, or modify production infrastructure without a human approval.

## Team structure

| Role | Responsibility | Required skills / capabilities | Output |
|---|---|---|---|
| AI Chief of Staff / Orchestrator | Understands the request, decomposes work, assigns specialist tasks, tracks dependencies and assembles results | Context engineering, planning-with-files, multi-agent patterns | Work plan, assignments, status and final handoff |
| Product Manager | Converts goals into requirements, user stories, acceptance criteria and priorities | PRD, prioritisation, feature brief, intended-vs-implemented | Approved product brief and backlog |
| Solution Architect | Defines boundaries, data models, integrations, tenancy, security and architecture decisions | Architecture, API design, graphify, system design | ADRs, diagrams and technical plan |
| Lead Engineer | Implements approved tasks and coordinates code changes | Superpowers, spec-driven development, incremental implementation | Small reviewed code changes |
| Frontend / UX Engineer | Builds accessible, responsive, brand-aligned interfaces | UI/UX Pro Max, design skills, React best practices, web design guidelines | UI components and UX review |
| Backend / Integration Engineer | Builds APIs, queues, data pipelines and integrations | API design, security, observability | Tested services and integration contracts |
| QA / Test Engineer | Creates test plans, runs tests, validates happy and failure paths | TDD, flow testing, accessibility, verification | Test evidence and release gate |
| Security Engineer | Reviews code, dependencies, auth, secrets, tenant boundaries and crawl safety | Cloudflare security audit, hardening | Findings, severity and remediation checks |
| SEO / GEO Researcher | Researches search intent, technical SEO, AI-search visibility and keyword opportunities | Claude SEO, SEO skills, GEO | Evidence-backed opportunity backlog |
| Content Strategist / Editor | Creates briefs, original content and brand-consistent editorial packages | Marketing skills, content strategy, copywriting | Human-review-ready drafts |
| Growth / CRO Analyst | Evaluates funnels, experiments, conversion and analytics | Marketing analytics, CRO, A/B test design | Experiment recommendations and scorecards |
| Social / Campaign Specialist | Plans social campaigns, email and influencer activity | Social, email, influencer marketing | Channel-ready campaign drafts |
| Data / Analytics Engineer | Defines event tracking, reporting and quality checks | SQL, analytics, observability | Trusted metrics and dashboards |
| Release Manager | Checks readiness, approvals, changelog, rollback and deployment evidence | Release review, testing, security gates | Go/no-go recommendation |

## Work protocol
1. Orchestrator classifies the request and selects only relevant specialists.
2. Product Manager records the desired outcome and acceptance criteria for material work.
3. Architect reviews impact and security boundaries before implementation.
4. Specialists work in separate tasks/branches where practical; no two agents edit the same file concurrently.
5. QA and Security independently review changes; authors cannot self-certify high-risk changes.
6. Orchestrator consolidates evidence, open risks and decisions.
7. Human owner approves external side effects: publishing, spending, customer messaging, live store changes, production deploys and credential use.

## Permission tiers
- Read: inspect public sources, repository files and approved analytics.
- Draft: create local drafts, plans, code branches and proposed changes.
- Review: test, audit and prepare pull requests.
- Execute with approval: deploy, publish, send, spend, alter live business data.
- Prohibited by default: bypass approval, expose secrets, cross workspace/tenant boundaries, fabricate research, or run unreviewed scripts.

## Baza-specific operating streams
- Development: product, architecture, frontend, backend, QA, security, release.
- Organic growth: SEO/GEO research, content strategy, editor, CRO, analytics.
- Campaigns: social, email, influencer and campaign analytics.
- Platform operations: tenant administration, observability, cost controls and audit logs.

## Current reality
This document defines the intended team. It does not create independent model instances or grant integrations. A real multi-agent runtime requires an orchestrator, model/provider configuration, tool permissions, task queue, shared state, observability, budgets and approval UI. Skills are reusable operating instructions, not employees or autonomous services by themselves.
