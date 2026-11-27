# Haven & Hill Realty — Documentation Index

Welcome to the authoritative knowledge base for **Haven & Hill Realty Ltd**.  
Every agent, designer, and engineer must read this index before modifying code or proposing design changes.

---

## 1. Where to Start (Mandatory Onboarding)
1. [AGENTS.md](../../AGENTS.md) — Root governance, HybridCraft rule, and external-design boundary.
2. [Project Charter](project/project-charter.md) — Mission, scope, and client commission standard.
3. [Decision Log](decisions/decision-log.md) — Approved decisions that must not be silently reversed.
4. [Brand Foundation](brand/brand-foundation.md) & [Design Tokens](../src/styles/tokens.css) — Canonical palette, typography, and logo rules.

---

## 2. Authoritative Directory by Task

| Task / Role | Authoritative Documents |
|---|---|
| **Business & Scope** | `docs/project/project-charter.md`, `business-context.md`, `business-model-and-services.md`, `project-scope.md`, `assumptions-and-constraints.md` |
| **Brand & Assets** | `docs/brand/brand-foundation.md`, `brand-guidelines.md`, `logo-specification.md`, `typography-guidelines.md`, `photography-guidelines.md`, `brand-asset-manifest.md` |
| **Research & Evidence** | `docs/research/research-log.md`, `competitor-benchmark.md`, `competitor-failure-analysis.md`, `ai-slop-failure-analysis.md`, `user-research.md`, `user-personas.md`, `user-journeys.md`, `research-sources.md` |
| **UX & Visual Design** | `docs/design/strategic-design-direction.md`, `hybridcraft-principles.md`, `information-architecture.md`, `sitemap.md`, `page-specifications.md`, `design-system.md`, `component-inventory.md`, `responsive-design-specification.md`, `animation-and-interaction-specification.md`, `accessibility-specification.md` |
| **Engineering & QA** | `docs/engineering/existing-architecture-audit.md`, `proposed-architecture.md`, `frontend-conventions.md`, `data-model.md`, `content-model.md`, `integrations.md`, `performance-strategy.md`, `testing-strategy.md` |
| **Planning & Roadmap** | `docs/planning/implementation-roadmap.md`, `agent-work-allocation.md`, `project-risks.md`, `quality-acceptance-criteria.md` |

---

## 3. How Changes Are Recorded
- Any change to brand tokens, logo geometry, core routes, or technical stack **must** be logged in `docs/decisions/decision-log.md` with rationale and approval status.
- Design direction, brand identity, and scope approvals require explicit client sign-off before Phase 5+ implementation begins.
