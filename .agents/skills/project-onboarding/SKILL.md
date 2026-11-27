---
name: project-onboarding
description: Mandatory onboarding procedure for any agent starting work on Haven & Hill Realty. Run before editing code, designing pages, or proposing architectural changes.
---

# Project Onboarding

## When to Activate
Activate at the start of every new conversation or task in this repository before making any edits.

## Required Context Documents
1. `AGENTS.md`
2. `docs/README.md`
3. `docs/project/project-charter.md`
4. `docs/brand/brand-foundation.md`
5. `docs/design/design-system.md`
6. `docs/decisions/decision-log.md`
7. `src/styles/tokens.css`

## Procedure
1. Read `AGENTS.md` and `docs/decisions/decision-log.md` to understand active approvals and constraints.
2. Check the current phase in `docs/planning/implementation-roadmap.md`—never implement unapproved phases prematurely.
3. Review `.agents/rules/` for rules relevant to your task.
4. Inspect existing components and tokens before creating new files.

## Failure Conditions
- Editing routes or styles without reading `decision-log.md` and `tokens.css`.
- Reversing an approved brand or architectural decision silently.

## Verification Checklist
- [ ] Confirmed current project phase and approved design direction.
- [ ] Verified canonical tokens in `src/styles/tokens.css`.
- [ ] Identified the exact skills required for the upcoming task.
