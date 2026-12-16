# Nalar homepage

Use the approved editorial grid and original orange logo. Cobalt ink on warm paper and luminous blue on charcoal are equal expressions of one identity. The homepage is for CEOs deciding whether to investigate a particular workflow. Keep the left edge steady. Use one single-ink illustration at a time. A shared particle texture and contrasting silhouettes keep the three figures readable at small sizes. Text stays still.

## Type and grid
Geist Sans for interface and headline, italic Instrument Serif for one phrase per display heading, Geist Mono for measurements. A 12/8/4 column system, 1440px content ceiling. Keep copy close to the decisions it describes. Use full-width rules to separate chapters. Hero, product walkthrough, integrations, briefing, agent explorer, industries, security and closing each have a distinct composition.

## Briefing choreography
A real, local five-step simulation, responsive at compact widths. Borrow the word-by-word answer from Stageshow's ai-chat example. Set one focus per step, stationary sources and a stable reading area. Enter on a regional revenue question, inspect collections and inventory, then present a draft. Hold at a human decision and allow reset. No submission. Avoid simulated cursor actions on visitors' controls.

## Implemented tokens

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | #F9F9F6 | #0B0D12 |
| Panel | #FFFFFF | #14171E |
| Ink | #14161B | #F5F5F2 |
| Secondary copy | #555B66 | #ADB4C0 |
| Interactive blue | #304DD5 | #93ADFF |
| Artwork ink | #1339E3 | #7599FF |
| Orange | #F4512A | #FF7048 |
| Rule | #DADCD9 | #30343C |

The light paper is slightly brighter than the initial palette. The dark link blue is lighter to keep fine type readable. The original logo retains its own orange. Use the inverse ink button for the primary decision. Keep external arrows distinct from in-page play and navigation symbols.

## Components and motion

- Header and footer share wordmarks. Switch at 950px to a compact menu. At phone widths the demo stays in the hero and mobile menu.
- The hero uses two halves above 740px. On small screens the message, controls, then figure follow the reading order. The headline uses two deliberate lines. The three product names stay visible in both languages.
- The hero draws 104,000 grains in WebGL. Each drawing has its own depth profile and rotates with the pointer. The particles disperse and regroup over 1.1 seconds. Motion stops offscreen, while hidden or paused. Reduced motion and WebGL fallback use stills rendered from the same geometry.
- The cobalt brain, orange robot and graphite or silver shield with a user silhouette cycle every six seconds. Selecting a product holds it and opens the matching example. Vault represents role-based access throughout the workflow.
- The briefing advances at 3.7 seconds per step until approval. The text reveal uses a Stageshow Stream and a GSAP timeline. Direct selections reveal the complete message. Reduced motion opens a manual briefing with the same data.
- Sector photographs are local Nalar imagery with a restrained blue print treatment. Integration names identify source systems. They do not imply endorsements.

## Components to maintain

Global CSS owns colors, typography, shared buttons, spacing and responsive grids. Component styles are scoped to Home, Platform, Briefing, Workers and Sections. Keep display text readable without animation. Verify both languages, both themes, keyboard focus and reduced motion after changing any surface.

## Workers

Each role has an original 60,000-point character. Keep the order in components/agents.ts, lib/agents.mjs and lib/agentColors.mjs aligned. The same light and dark ink pairs are used for the small mask, selected rule, animated character and response marker. Each character also has a unique silhouette or feature. Always show the role label. Use the palette only inside the agent explorer to preserve the main product colors.

The [character sheet](docs/previews/Agents.png) shows all 12 roles. Regenerate the stills with `npm run art` after a geometry change.
