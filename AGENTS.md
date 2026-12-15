<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Design System Rules & Guidelines

All new and modified pages MUST strictly follow the design system specifications documented in [.agents/rules/design-system.md](file:///C:/Users/HP/Desktop/CFP%20WEBSITE/.agents/rules/design-system.md).
- Fonts: Plus Jakarta Sans (Headings/Display) & Inter (Body/Inputs/Labels).
- Primary Colors: #592500, #6C2F00, #8B4513, #FFF8F5, #FBF2ED, #F5ECE7.
- Borders: Thin 1px stroke (#D5C9C1 / #E8DFD9), rounded-full / rounded-xl, no heavy ring focus outlines.
- Status Badges: Green (#15803D), Orange (#D97706), Red (#BA1A1A).
- UI Components: Standardized TrainerHeader (`TrainerHeader`), Standardized PageHeroBanner (`PageHeroBanner`), Custom French Calendar Popovers, CustomDropdown, UserProfileMenu.
- Official Filières (5): Couture, Coiffure, Restauration, Électricien, Agri-élevage.
- Workflow Rule: Work exclusively with mock data for these filières (1 Formateur, Élèves, Direction Études, Surveillant, Admin) with real-time sync readiness. Do NOT build other role dashboards until explicitly requested.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
