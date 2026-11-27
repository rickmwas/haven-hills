# 04 — Component Consistency

- One canonical site shell (`Header`, `Footer`, `MobileDrawer`) shared across all routes so brand visibility and navigation never drift.
- One canonical button system (`Primary`, `Secondary`, `Text`, `Icon`) with defined hover, active, focus-visible, disabled, and loading states.
- Property presentation is intentionally differentiated by context (e.g., Editorial Feature, Search Result Card, Compact Related Card) while sharing unified price, spec, and status sub-components.
- Never duplicate a component or create route-specific CSS overrides that contradict `src/styles/tokens.css`.
