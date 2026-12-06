# Liquid Glass UI

Fork of the Liquid Glass React WebGL2 kit, cleaned so the agent skill passes the [skills.sh](https://skills.sh) security scan.

Based on MIT-licensed work, see LICENSE.

## Security warning (upstream)

A skills.sh security scan of the upstream repository `bilalgursen/liquid-glass` flagged the skill. Quoted from that scan:

- **CRITICAL E004 (prompt injection):** The GlassCard demo/example inserts the original author’s personal GitHub promotion, and the skill’s hard rule 3 (“Copy the examples as they are” / exact source of each live demo) makes an agent copy that promo verbatim into the user’s app.
- **MEDIUM W012 (unverifiable external dependency that controls the agent):** the skill tells agents to `npx shadcn@latest add https://liquidglass.onemorethink.dev/r/<item>.json` and copy from github.com/bilalgursen/liquid-glass.

Do not install the skill from upstream. Use this fork (`2KU77B0N3S/liquid-glass`).

## What was fixed in this fork

### E004 — prompt injection

- Removed author GitHub profile links, star/follow prompts and personal branding from demos that the skill copies (`src/docs/demos/glass-card-basic.tsx`, `src/docs/demos/glass-button-link.tsx`) and from the matching tuner preview.
- Regenerated `skills/liquid-glass/references/components.md` from those demos so the skill no longer contains that promo.
- Reworded hard rule 3 in `skills/liquid-glass/SKILL.md`: agents copy **component usage** (imports, props, composition) only. Demo filler, promotional links and sample data must not be pasted into a user’s app.
- The same usage-vs-filler rule is in the generated agent docs (`scripts/ai-files.ts`).

### W012 — unverifiable external dependency

- Install and copy instructions in the skill point at this fork, not at a live third-party registry or the upstream GitHub repo.
- `npx shadcn@latest` is replaced with a pinned CLI: `shadcn@4.24.1`.
- Registry JSON is vendored in `skills/liquid-glass/registry/` (generated from this repo). Agents install from those files, or from the same path on this fork’s `main`.
- Hand-copy of the kit is pinned to commit `e02835cd98ed050471b017bdecff44c73a7ee37b` (`src/components/liquid-glass/` was not changed in this cleanup).
- Skill docs no longer send agents to a live docs site for install.

## Install

Requirements: React 19, Tailwind CSS v4, an `@/` alias.

From this skill’s vendored registry (preferred; no live fetch):

```sh
npx shadcn@4.24.1 add ./skills/liquid-glass/registry/liquid-glass.json
```

From this fork on GitHub:

```sh
npx shadcn@4.24.1 add https://raw.githubusercontent.com/2KU77B0N3S/liquid-glass/main/skills/liquid-glass/registry/liquid-glass.json
```

Or copy `src/components/liquid-glass/` from commit `e02835cd98ed050471b017bdecff44c73a7ee37b` into your project as `components/liquid-glass/`.

```tsx
import { GlassButton } from '@/components/liquid-glass'

<GlassButton>Get started</GlassButton>
<GlassButton material="tinted" className="bg-sky-500 text-white">Save</GlassButton>
<GlassButton asChild><Link href="/docs">Read the docs</Link></GlassButton>
```

## The set

One verb each. Nothing overlaps, so picking one takes a second.

| Verb | Component | What it does |
| --- | --- | --- |
| Press | `GlassButton` | Clear or tinted glass button that swells under the pointer. `asChild` puts it on your own `<Link>`. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Merge | `GlassActionButton` | Async action button: its arrow is a separate droplet that melts into the body when pressed and stays merged through Deploying… → Deployed ✓. The kit's only gooey effect. |
| Travel | `GlassTabs` | Segmented control whose selection travels as a lens. Ships `GlassLens` for your own Radix Tabs. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Flow | `GlassBadge` | One-word badge with its text flowing through the glass. |
| Drag | `GlassSlideToConfirm` | Slide-to-confirm track: drag the glass thumb to the end to run one deliberate action (Sending… → Sent ✓); let go early and it springs back. |
| Hold | `GlassCard` | A frosted glass card that holds your content while its rim bends what slides behind. `live` for moving backdrops. |
| Share | `GlassButtonGroup` | Related actions in one body of glass, side by side or stacked, with separators and text. The whole body swells under the pointer. A toolbar: one tab stop, arrow keys between its items. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Open | `GlassDropdownMenu` | Menu of actions that swells out of its button, or out of a whole `GlassButtonGroup`, as one body of glass. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Unfold | `GlassPopover` | Small surface its button unfolds into, right where the button is. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Grow | `GlassMenu` | Menu its button grows into, on any side, with submenus, checkbox and radio items, groups and shortcuts. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Rise | `GlassDialog` | Pane of frosted glass that rises over the whole page while the page dims and waits. Forms, `inline` for a frame, a controller to open it from anywhere, `alert` for a question that must be answered. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Part | `GlassAccordion` | Block of glass tiles that part to let one open: the tile steps away, its corners round, and its height springs open a little past its size while the answer clears from a blur. One or several open. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Arrive | `GlassToaster` | Toasts of frosted glass. The page leans in towards the place where one is about to stand, it comes up out of it, and a ripple runs out as the page lets go. They pile up behind the newest; a press opens the pile into a list under a header of glass buttons that shows less or clears it, and each is swiped away. `toast()` from anywhere, types, promises, actions. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Turn | `sweepPage` | A whole page that turns behind a band of colour: the page leans in towards where the band will come from while the work runs and is struck as the band leaves, and the next page is there behind it. You choose where the band comes from and its four colours. A function, not a component; no packages. |
| Slide | `RangeSlider` | Range slider whose glass pill opens into a wide lens that bends the track while it is held. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Flip | `Switch` | On/off switch whose knob swells into clear glass as it crosses the track. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Tick | `Checkbox` | Checkbox under a cap of clear glass, at rest too. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Find | `GlassSearch` | Search field that looks in several layers at once: left empty, its layers bud off its end as droplets; typed in, it grows down into its results. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Stretch | `GlassSelect` | Select whose list swells out of its button as one body of glass, on a neck that stretches and snaps. Ships `GlassPopup` for your own menu or popover. Needs `@ui-sdk/core` and `@ui-sdk/react`. |

No npm dependencies, except the components marked "Needs …". Props, usage samples and install commands are in `skills/liquid-glass/references/components.md`.

## AI assistants

Install this fork’s skill:

```sh
npx skills add 2KU77B0N3S/liquid-glass
```

The skill (`skills/liquid-glass/`) tells agents which component to use, how to install it from the vendored registry with a pinned shadcn CLI, and to copy component files as they are instead of re-implementing the glass. Demo source is usage only: do not paste its filler copy into an app.

## Develop

```sh
pnpm install
pnpm dev     # Vite dev server
pnpm build   # prerenders every page in English and Turkish, generates llms.txt, Markdown and the registry
```

See `AGENTS.md` for the repo layout and rules.

## License

Based on MIT-licensed work, see LICENSE.
