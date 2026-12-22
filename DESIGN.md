---
name: Bgentic
description: AI built systems, managed. A navy observatory with one luminous system at its centre.
colors:
  # the brand palette (Bgentic brand guidelines, 2026-11): navy the most, light blue the least
  navy: "#060b17" # deepened from the guidelines' #0f172a: same hue and chroma ratio, OKLCH 0.150 / 0.029 / 266
  light-blue: "#3b82f6"
  cream: "#fbf7f3"
  slate: "#5d5a63"
  sand: "#d7cfc5"
  # mixes of it, each with one job
  navy-raised: "#0c101c"
  navy-raised-2: "#0f141f"
  navy-glow: "#152c55"
  navy-glow-deep: "#112344"
  text-on-navy: "#938f8c"
  quiet-on-navy: "#82807f"
  slate-on-sand: "#474650"
  blue-hover: "#5692f6"
  # semantic status only, never decoration
  signal-success: "#45cf92"
  signal-warn: "#f2b544"
  signal-danger: "#f0787c"
  # the light theme (2026-12-22): warm paper tinted from the brand, no shadows (but the menu bar's); text quiet is slate
  light-page: "#f8f4ef"
  light-band: "#f1ece5"
  light-band-deep: "#e9e3da"
  light-card: "#fcfaf7"
  light-ink: "#0f172a"
  light-body: "#403e47"
  light-link: "#2457b5"
typography:
  display:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.75rem, 1.55rem + 4.1vw, 5rem)"
    fontWeight: 640
    lineHeight: 1.02
    letterSpacing: "-0.035em"
    fontVariation: "'opsz' auto"
  headline:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.25rem + 2.5vw, 3.5rem)"
    fontWeight: 640
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.012em"
  lede:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 0.98rem + 0.35vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.006em"
  label:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.3
  index:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0em"
    fontFeature: "'tnum'"
rounded:
  sm: "7.2px"
  md: "9.6px"
  lg: "12px"
  xl: "16.8px"
  sheet: "20px" # the phone menu, a continuous corner
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  container: "72rem"
  container-wide: "80rem"
  header: "4.875rem" # the menu bar's 14px gap plus its 64px
  grid-cell: "64px"
  stack-sm: "0.75rem"
  stack-md: "1.5rem"
  stack-lg: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.light-blue}"
    textColor: "{colors.navy}"
    rounded: "{rounded.lg}"
    height: "44px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.blue-hover}"
    textColor: "{colors.navy}"
  button-glass-on-navy:
    backgroundColor: "rgba(255, 255, 255, 0.05)"
    textColor: "{colors.cream}"
    rounded: "{rounded.lg}"
    height: "44px"
    padding: "0 20px"
  button-glass-on-paper:
    backgroundColor: "rgba(255, 255, 255, 0.55)"
    textColor: "{colors.navy}"
    rounded: "{rounded.lg}"
    height: "44px"
    padding: "0 20px"
  card-on-navy:
    backgroundColor: "{colors.navy-raised}"
    textColor: "{colors.text-on-navy}"
  card-on-paper:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.slate}"
  icon-tile-on-paper:
    backgroundColor: "rgba(59, 130, 246, 0.07)"
    textColor: "{colors.light-blue}"
  button-primary-light:
    backgroundColor: "{colors.light-ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.lg}"
    height: "44px"
    padding: "0 20px"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.light-ink}"
    rounded: "{rounded.lg}"
    height: "44px"
    padding: "0 20px"
  card-light:
    backgroundColor: "{colors.light-card}"
    textColor: "{colors.light-body}"
  menu-bar:
    backgroundColor: "rgba(12, 18, 34, 0.34)" # 62% once the page moves under it; blur(20px) saturate(180%), a sheen over it
    textColor: "{colors.cream}"
    height: "64px" # a floating panel as wide as the content column, 14px from the top
    rounded: "16px"
    padding: "0 24px" # 20px on phones
  menu-bar-light:
    backgroundColor: "rgba(252, 250, 247, 0.36)" # 45% once the page moves under it
    textColor: "{colors.light-ink}"
    height: "64px"
    rounded: "16px"
---

# Design System: Bgentic

## Overview

**Creative North Star: "The Navy Observatory"**

The site is a dark instrument room lit from one source. A deep navy field holds a single luminous point cloud, the ink orb, which stands for Bgentic's system and is carried through the opening of the page: it sits in the hero, takes the spine between each problem and its fix, then docks as the hub of the six services. Everything else on the stage is quiet so the light has somewhere to fall: white display type set tight, pale sky body copy, 1px hairlines, a faint technical grid that fades out from the orb.

Below the hero the page alternates between two materials (2026-11, from the brand guidelines). Navy carries the product: the app, the film, the clients and the close. Warm paper carries the story between them: cream for the four leaks, how we work and pricing, sand for the services. Each band is one material, so the change between them reads as turning a page rather than a change of site. Depth comes from light (a radial glow, a lit top edge, a navy shadow under paper), never from neon or saturated colour. The palette is pinned by the brand: navy, light blue, cream, slate and sand. Do not invent colours; mix these.

The light theme (the default since 2026-12-22; dark is the visitor's choice) is the same page on warm paper rather than a white screen (2026-12-22, after thefoundryengine.com's method, not its colours). Every neutral is tinted from the brand's cream, sand, navy and slate: an off-white page, a slightly deeper tone for alternate bands, cards a step lighter than the band they sit on, a navy ink, one muted blue. Sections part by a small change of tone and surfaces by a faint hairline; nothing casts a shadow. The product still shows through in navy: the app window, the film, the plan's slab, the engineering strip.

Density is low and rhythmic: one idea per viewport on the stage, generous fluid padding, measures held to 34–46ch.

**Key Characteristics:**
- Navy bands for the product, cream and sand bands for the story, alternating down the page.
- One luminous object (the ink orb) as the only illustration.
- Inter Variable at every size, optical sizing on, display weights at 640 with negative tracking.
- Pill buttons; exactly one filled accent action per view.
- Motion is native scroll, sticky pins, CSS scroll timelines and one critically damped spring. No animation library.
- Light and dark themes switch by token, not by second stylesheet. The light theme is warm paper with no shadows: tone steps and hairlines only. The one exception is the menu bar, a floating pane of glass that casts one soft shadow, and the sheet that drops from it.

## Colors

The Bgentic brand palette, exactly as the brand guidelines give it (2026-11). Navy is used the most and light blue the least; cream, slate and sand support them. Every other colour on the site is a mix of these five, named below with the one job it does. The palette lives in `src/styles/depth.css` (`:root`) and re-points the inherited tokens for the navy bands (`:root[data-theme="dark"]`) and the paper bands (`.paper`, `.paper-sand`).

### The palette
- **Navy #060B17** (navy): the primary. The ground of every navy band, the ink of every paper band, and the label on the filled action. The guidelines give #0F172A; the site deepens it to a near-black navy for depth (2026-11-03), keeping its hue (266°) and its chroma for its lightness so it still reads as navy beside cream, not black.
- **Light Blue #3B82F6** (light-blue): the accent, used least. The one filled action per view, the focus ring, the selected tab, the rail's fill, links and icons on navy, and small graphic marks on paper. Never text on paper: it's 3.5:1 on cream. On sand it falls under 3:1, so there the focus ring is a deeper blue, #1F5FCC (3.8:1).
- **Cream #FBF7F3** (cream): headings on navy (18.5:1), the paper bands' ground, and paper cards.
- **Slate #5D5A63** (slate): body copy and notes on cream (6.3:1).
- **Sand #D7CFC5** (sand): the services band's ground, and the warm base of the grey text on navy.

### Mixes, each with one job
- **Navy raised** (navy-raised #0c101c, navy-raised-2 #0f141f): navy lifted toward cream for surfaces on navy: cards, windows, panels.
- **The inherited dark sheet** (cards #20242f, fills #2e313b, lines #32363f, glass, sky tints #102141 to #204685): the Deal Desk's dark tokens, which the subpages' components still use, moved onto navy at the lightness each had, so their elevation steps hold. They're re-pointed in `depth.css`; `tokens.css` is untouched.
- **Navy glow** (navy-glow #152c55, navy-glow-deep #112344): navy tinted with blue for the faint light behind a navy band's content.
- **Text on navy** (text-on-navy #938f8c, quiet-on-navy #82807f): sand dimmed into navy for body copy (6.1:1) and notes (5.0:1).
- **Slate on sand** (slate-on-sand #474650): slate deepened with navy for body copy on sand (6.0:1); plain slate on sand is 4.4:1.
- **Blue hover** (blue-hover #5692f6): the filled action's hover, the blue lifted toward cream.
- White and black appear only as alphas for light and shadow: a lit top edge, a gloss, a shadow.

### The light theme (2026-12-22)
The light theme's ladder, in `src/styles/theme-light.css` (`:root[data-theme="light"]`, re-pointing the same tokens). No pure white ground and no blue-tinted white (the inherited #f4f6fa is gone).
- **Page #F8F4EF** (light-page): the ground of every band that is navy in the dark theme. The browser's theme colour.
- **Band #F1ECE5** (light-band): the alternate tone, the dark theme's cream bands (`.paper`). 1.07:1 against the page: a page turning, not a border.
- **Deeper band #E9E3DA** (light-band-deep): the dark theme's sand bands (`.paper-sand`), a step deeper again (1.09:1 against the band), so a cream band beside a sand one still parts.
- **Card #FCFAF7** (light-card): cards and raised surfaces, the phone sheet, the tint of the menu bar's glass, the footer's pills: a step lighter than whatever band they sit on, edged by a navy hairline at 7-8%.
- **Ink #0F172A** (light-ink): headings and labels, the brand guidelines' navy (16.3:1 on the page, 14.0:1 on the deeper band), and the primary button's fill.
- **Body #403E47** (light-body): running text and the menu's links, slate taken toward navy (9.6:1 on the page, 8.2:1 on the deeper band).
- **Quiet #5D5A63** (slate): notes, captions, meta (6.2:1 on the page, 5.3:1 on the deeper band).
- **Link #2457B5** (light-link): text in the accent: links, the coloured phrase's start (6.2:1 on the page, 5.3:1 on the deeper band). The light blue #3B82F6 stays for marks, fills and the focus ring (3.4:1 on the page); on the deeper band the focus ring is the link blue.
- **Lines:** navy at 8% for hairlines, 12% for dividers, 18% for the outline button's edge; form fields take a solid warm border, #857F77 (3.8:1 on a card, WCAG's 3:1 for controls).

### Signal colours
- **Success, warning, danger** (signal-success, signal-warn, signal-danger): the only colours outside the palette, and only ever a status, such as Paid, Overdue or Live, as a small mark or pill beside its words. Never decoration.

### Named Rules
**The Band Rule.** A band is one material. Navy carries the product (hero, the app, the film, clients, the close); paper carries the story (the leaks, how we work and pricing on cream, the services on sand). Bands alternate, so two navy bands never touch. Inside a paper band a few things stay navy, the product showing through: photographs, the example panels on the service cards, the step numbers and the engineering strip. They re-point their own tokens back to navy (`.paper :is(...)`).

**The Pairing Rule.** Only the brand's approved pairings carry text: cream or sand on navy, navy or slate on cream, navy or deep slate on sand, navy on light blue. White on light blue is 3.7:1 and is not used; the filled action's label is navy.

**The Least Rule.** Light blue is rare by design: one filled action per view, and otherwise only state (selected, focused, live) and fine graphic marks. If a view has two blue fills, one of them is wrong.

**The Verbatim Sheet Rule.** `src/styles/tokens.css` is the Deal Desk's sheet, ported verbatim. Never edit a value in place; the brand palette re-points its tokens from `depth.css`.

## Typography

**Display Font:** Inter Variable (with ui-sans-serif, system-ui, -apple-system, Segoe UI)
**Body Font:** Inter Variable, the same family
**Label/Mono Font:** none; indices use Inter's tabular figures

**Character:** one family at every size, as on the Deal Desk and the proposals. The optical-size axis gives the display cut at headline sizes and the text cut at body sizes; hierarchy comes from weight and tracking, not from a second face.

### Hierarchy
- **Display** (640, 44px to 80px fluid, 84px at 1600px and up, 1.02): the hero h1 only, a two-line lockup that never wraps a line at 1024px and up. The second line takes the stage accent. It never animates on load.
- **Headline** (640, 32px to 56px fluid, 1.06, -0.03em): section titles on the stage and the light page.
- **Title** (600, 19px, 1.3, -0.012em): problem, fix and service names.
- **Lede** (400, 17px to 20px fluid, 1.55): the hero lede (max 40ch) and section intros (17px to 19px, max 46ch).
- **Body** (400, 16px, 1.55 to 1.6, -0.006em): row and node text, held to 34–38ch.
- **Label** (500, 15px): navigation links (86% opacity, full on hover) and medium buttons (550). The 01 column legend is 14px at 500.
- **Index** (500, 12px, 0 tracking, tabular figures): the spine rail's section numbers; 600 for the current section.

### Named Rules
**The Weight-Not-Face Rule.** Display and headline sit at 640, titles at 600, actions at 550, labels at 500. Contrast between levels comes from these steps and tightening tracking (-0.006em body to -0.035em display), never from a second typeface.

**The Balanced Lines Rule.** Headings use balanced wrapping and paragraphs pretty wrapping; measures stay between 34ch and 46ch.

## Layout

A single centred container, `min(100% - 2 * gutter, container)`, with a fluid gutter (16px to 40px) and a 72rem container that widens to 80rem at 1600px and up. The menu bar floats 14px from the top and is 64px tall; pages clear both (`--header-h`, 4.875rem), and anchors scroll-pad by that plus 1.5rem.

The hero is a full viewport (at least 40rem) on a 12-column grid at 1024px and up: copy in columns 1–6, the orb's anchor in 7–12, 24px column gap. Below 1024px it is one column, copy first and the orb under it, and below 640px the hero actions go full width.

Section 01 is a three-column matrix at 1024px and up: problems right-aligned on the left, an empty spine (15rem to 22vw) in the middle where the orb sits, fixes on the right. Below that each row stacks, with the fix indented behind a hairline. Section 02 is a two-column list from 640px; at 1024px and up the six services alternate left and right of a central column sized to 70% of the orb, the outer rows leaning 24px toward the core. Vertical padding is fluid and viewport-aware (for example 96px to 144px on 01), so the stage breathes on tall screens.

The orb's canvas box is `min(86vw, 27.5rem)` static and `min(42vw, 80svh, 40rem)` at 1024px and up; it is sized once at its largest and only ever drawn smaller.

The spine rail sits fixed in the left gutter, vertically centred, from 1280px; below 1536px its current label shows only while the rail is hovered or focused, so it never sits over hero copy.

### Named Rules
**The Brief-Pinned Grid Rule.** The 64px technical grid behind the hero belongs to the stage, pinned by the brief: 1px lines at 7% sky-400, masked by a radial fade centred on the orb (centred under the copy below 1024px). It is not a general background texture for other sections.

## Elevation & Depth

Depth is light, not lift. On the stage it comes from the navy gradient, a 48rem by 36rem radial glow behind the orb, the `screen`-blended canvas, and the menu bar's glass, which floats over all of it. On the dark theme's paper bands it is a navy shadow under paper (a tight contact shadow under a soft ambient one); on navy, lightness steps rather than shadow.

In the light theme (2026-12-22) there is no shadow at all. Sections part by tone (page, band, deeper band), cards by being a step lighter than their band and by a hairline, and the navy islands by being navy. Every shadow token is the empty shadow `0 0 #0000` (not `none`, so the lists that add an edge to it stay valid), the grain is off, and the pieces drawn on cards (the week's notes and invoices, the bento's panels, the case studies' devices, the services showcase, an article's cover, the footer's pills and marquee) keep their own edges and lose what they cast. The one exception is the menu bar, a floating pane of glass that casts one soft shadow (`0 16px 36px -14px`, navy at 20%), and the phone sheet that drops from it (`0 24px 48px -28px` at 22%, over its scrim). The hero's orb is the same drawing inverted into ink, lifted in saturation (1.8) so its ribbons read as the brand's blue-slate rather than dusty grey, and held at 55%, so it is a soft mark, not a dark mass; a radial mask over the glass core's highlight (up and left of centre) fades the orb there, so the inverted highlight shows the paper instead of a grey thumbprint. The step discs on How we work are light: the ink on a blue-tinted disc with a blue hairline, ringed in the band's tone where the rail meets them.

### Shadow Vocabulary
- **Action halo** (`inset 0 1px 0 rgb(255 255 255 / 0.18), 0 1px 2px rgb(15 30 58 / 0.3), 0 10px 28px -10px rgb(43 111 230 / 0.7)`): the filled primary button only; the blue halo is what makes it the one lit thing in the view.
- **Glass sheen** (`inset 0 1px 0 rgb(127 176 247 / 0.28)`): the glass button's top edge on the stage.
- **Node glow** (`0 0 1.5rem -0.25rem rgb(43 111 230 / 0.55)` with a 1px sky-400 ring at 55%): a service icon once it is lit in 02.
- **Card, lift, float, glass** (`--b-shadow-card`, `--b-shadow-lift`, `--b-shadow-float`, `--b-glass-shadow`): the inherited Deal Desk depth set; empty in the light theme.
- **Menu bar glass** (2026-12-22): `blur(20px) saturate(180%)`, Apple's own recipe, under less tint than theirs, so the page shows through as colour and shape. On one flat tone it reads as a pane by its light: a sheen falling from the top edge, a 1px border with a lit line along its top, one soft shadow. Dark: navy at 34% (62% scrolled), sheen #94B2E8 13% to 3%, top line white 12%, border white 12%, shadow `0 16px 40px -12px` black 55%. Light: cream at 36% (45% scrolled), sheen #FFFDFA 55% to 22% and the faintest blue (7%) at the foot, top line white 90%, border navy 12%, shadow `0 16px 36px -14px` navy 20%. Scrolled, the tint is as thick as the labels need for 4.5:1 over the opposite tone. 94% where the browser can't blur; solid under reduced transparency and when more contrast is asked for; Canvas in forced colours.

**The Flat Paper Rule.** In the light theme nothing casts a shadow. If two things need parting, change the tone or add a hairline; if a surface needs to read as raised, make it a step lighter than its band. The menu bar and its sheet are the one exception: they sit over the page rather than in it, so they cast one soft shadow each. Nothing else earns one.

### Named Rules
**The One Light Rule.** On the stage, glow belongs to the orb, the primary action and lit service icons. Nothing else emits light.

## Shapes

Round where the hand touches, square where the eye reads. Every action is a full pill (999px), and service icons sit in 44px circles with a 1px hairline. Sections, rows and the stage itself are unboxed: no cards on the stage, structure is carried by 1px hairlines (stage rules at 16% sky-400), the grid and alignment. The base radius for shadcn surfaces is 12px with a 7.2px, 9.6px and 16.8px scale around it. Focus is a 2px outline offset 3px: accent-blue on light, sky-400 inside the stage. A field with an error takes the danger red edge in both themes (#D93A40 in light, 4.5:1 on the field).

## Components

### Buttons
Pills that press: the press answers in 120ms at 97% scale, hover and colour changes run 160ms on the ease-out curve.
- **Shape:** full pill (999px); weight 550, -0.006em tracking; sizes sm (36px, 16px padding, 14px), md (44px, 20px, 15px), lg (48px, 24px, 16px), icon (36px square).
- **Primary:** light blue fill with a navy label (the brand pairing, 5.35:1), a cream-lit top and a soft blue halo; hover lifts the blue toward cream. The one filled action in a view.
- **Glass on navy:** a 5% white fill, a 1px white edge and a lit top, cream label. The partner action on navy bands, and inside the navy islands on paper.
- **Glass on paper:** a white-lit cream fill, a 1px navy edge at 14% and a navy shadow, navy label. The partner action on cream and sand bands.
- **Quiet:** no fill, current colour; hover to a 6% current-colour wash. The theme toggle.
- **In the light theme (2026-12-22):** the primary is navy (#0F172A, a faint lit top) with a cream label (16.8:1), flat, hovering a step lighter; its partner is an outline: transparent, a 1px navy edge at 18%, ink label, hover a 4% navy wash. Neither has a gloss or a shadow. Inside the navy islands the dark theme's buttons stay (light blue with a navy label, and clear glass).

### Navigation
- **Menu bar (2026-12-22):** a floating panel of clear glass, with thefoundryengine.com's measurements for what is on it, in our colours (see Menu bar glass under Elevation; `components/site/site-header.tsx`, styles in `depth.css`, "navigation: a glass bar"). It sits 14px from the top of the window (`--nav-top`), centred, as wide as the page's content column, 64px tall (`--nav-h`), with 16px corners. The logo, 30px tall, and Contact sit 24px in from its edges (20px on phones). The page either side of it stays clickable. The six links (Services, Case Studies, Pricing, About, Blog, Referrals) are centred on the panel, 36px apart (closing to 29px at 1024px): 11px capitals at 500, tracked 0.1em, muted (the ink at 78% in light, cream at 70% in dark), full strength under the pointer and on the page you're on, from the moment its link is clicked, and all at full strength once the page has scrolled, since muted they fell to 3.3:1 over the opposite tone. A 1px line under the word, as wide as the word, marks the link under the pointer and the page you're on, at any scroll. No box behind them. On the right, 12px apart: the theme switch, a 30px outlined circle with a 16px icon for the theme you're in (a sun or a moon; its label and tooltip say what pressing it does); Log in, in the links' style; and **Contact**, the bar's one filled button, a 34px pill in the same capitals at 600, in a soft tint of the brand blue (light: #CFDEF8 with a navy label; dark: the blue at 36% with a cream label). The page's loud button is the hero's. Once the page moves under it, or the sheet opens, the tint thickens (200ms, `--ease-out`). The glass is the bar's `::before`, not the bar (a backdrop-filtered element is a backdrop root and a containing block), and the bar carries its `view-transition-name` only while a transition runs.
- **Phone and tablet sheet (below 1024px):** the same items in the same order. The bar's capitals a step larger, 12px, since they're tapped. The six links as 48px rows, then under a hairline the theme switch as a row ("Light theme", a sun, and a switch that shows whether it's on) and Log in with its icon, then Contact as a full-width filled button below 640px (from 640px it stays in the bar; below 640px the bar shows it too once the page has moved past the top, fading in over 160ms, and hides it while the sheet is open). On a touch screen below 1024px the bar's Contact is 44px tall, level with the menu button. The sheet is solid, the theme's surface, so nothing on the page shows through its labels, with a 1px edge, light along its top edge and a 20px corner, 8px below the bar. On phones it is the bar's width; from 640px it is a 22rem card under the menu button (six short rows would leave a full-width sheet mostly empty) and grows from there. It drops in on the settle curve (260ms, from 4px up at 99%), over a scrim that dims the page (black at 50% in dark; in light a warm veil of the body ink, #403E47 at 22%, since navy turned the cream grey). While it is open the page behind it (skip link, page, footer) is `inert` and doesn't scroll (`html[data-nav-open]`), so Tab stays in the bar and the sheet. A tap on the scrim, Escape or the button closes it, and Escape or the scrim puts focus back on the menu button; widening past 1024px closes it. The menu button is 44px.
- **Page change: the sheet (2026-11-09, replacing the subtler "lift and focus" at the user's request):** like iOS presenting a sheet. The page you're leaving recedes, scaling to 92% and dimming to half brightness as its corners round to 28px, into a card on a dark ground (the navy mixed 45% toward black); the new page rides up from below the screen as a sheet, with rounded top corners, a lit 1px top edge and a shadow cast up onto the old page, and lands as its corners square off. Both run 720ms on the drawer curve (`--ease-drawer`), quick off the mark and a long friction-damped glide into place; the movement and dimming are compositor animations, the corners a separate small one. React's `<ViewTransition>` runs it (`app/template.tsx` marks each page); it animates the screen's root snapshot, so it costs the same however long the page is, and the header is lifted out and anchored above it (`view-transition-name: site-nav`). `<html>` carries `view-transition-name: root` inline, or React switches the root out. The hero's orb holds its frame while any view transition runs, so its grains don't compete with the transition for the GPU. Clicks pass through while it plays. Reduced motion: a 120ms / 180ms cross-fade, no movement; items don't press.
- **Scrolling within a page:** smooth everywhere (`scroll-behavior: smooth` on `<html>`): anchors, the skip link, the logo on the home page and back to top. `<html data-scroll-behavior="smooth">` has Next.js set it aside while it moves to another page, so the new page starts at its top at once, behind the sheet. Back to the top (`lib/scroll-to-top.ts`), the same on every page: within a screen and a half it's the browser's smooth scroll; from further down (2026-11-09: 1.5 screens, lowered from 2.5 so the shorter pages, /contact on a laptop, glide too), where a real scroll would have to paint every section on the way and stutters, it's a glide: the screen you're on slides down and away while the top of the page comes down from above, joined edge to edge so it reads as one long scroll up (900ms on `cubic-bezier(0.6, 0, 0.2, 1)`, a 5px motion blur at full speed, a view transition with the header anchored). The tab of the page you're on (Services on /services, Contact on /contact, in the bar or the phone sheet) takes you back to that page's top the same way: the glide from far down, a smooth scroll nearer the top, never a reload or a snap (2026-11-09). The logo: far down any page (past the same screen and a half) it glides back to the top of that page, as back to top does; nearer the top it's the way home (from another page, the home page slides up as a sheet; on the home page, a smooth scroll to the hero). Reduced motion: every scroll is instant.
- **Spine rail:** the page's numbered index, in the left gutter from 1280px. Each entry is a tabular two-digit number, a 12px tick and a label that slides in 4px. The current section steps up in colour and weight (sky-400 to white on the stage, slate to ink on light) and its tick lengthens; the others never fade below 4.5:1.

### Where the week goes (01)
Four places the hours go, named before the system that fixes them (2026-11-10, after the boss's revisions; a navy version and a bare one-line version were both tried that day and rolled back): leads, calendars, payments and invoicing, nurture sequences. The editorial header (the title, the intro beside it), then one row of four cards from 1280px, two by two from 640px, one column on phones; about 820px tall on desktop. Each is a cream paper card (the same material as How we work's steps): an icon tile and the name, the problem in slate, then at its foot a scene: the problem as it looks on a real screen (`components/home/week-scenes.tsx`). Leads: a stack of missed calls, a website enquiry and a Facebook DM, more than fit. Calendars: a morning where two bookings clash and a third is a no-show. Payments and invoicing: a pile of invoices, the top one 14 days overdue with its reminder still to send by hand. Nurture sequences: a question, one follow-up, "Delivered · 3 weeks ago", then a dashed "No reply". The scene is its own band, the card's full width, so it sits under the words and never beneath them; it fades in from above (a mask to 38%, which the boss signed off as seamless: keep it) and runs off the card's edges. Since the boss asked for it to be clearly legible (2026-11-10) it's at full strength, 11.5px: navy titles, slate details, white panels with a real edge and shadow on a faint grey tray, soft greys for surfaces (the invoice header and the stack behind it, the incoming bubble, the calendar's hour bands). The brand blue marks what's active: filled icon tiles, unread rows and dots, today's booking, the sent message, the Send reminder button (navy text on light blue). The danger red marks what went wrong: missed calls, the solid Clash and Overdue chips, the struck-through no-show, the due date, the dashed No reply. Colours are the palette and the existing danger status; there is no amber on the site. Scenes are hidden from screen readers (the card's words carry the meaning) and from forced colours; names, numbers and times are illustrative. No fixes, no arrows, and nothing moves: no hover, no reveal. In the row of four the heads share a 3rem height, so the problems start level. Copy in `content/home.ts` (`leaks`; the services bento's consultancy panel lists the first three names), styles in the 01 section of depth.css.

### Service Node (02)
A 44px icon circle (20px outline icon in sky-400, 6% sky fill, 1px stage hairline) beside a title and 34ch text. Where the orb travels, each node's glow fades in and a 1px rule draws toward the core, in reading order, as the pinned section scrolls.

### Client Gallery (05)
The four real clients as a product shoot.
- **Grid:** from 1280px, one row of four across the full width of the screen. The cards are the one part of the page that drops the container, with a slim margin of `clamp(1rem, 2.2vw, 2.5rem)` each side. The heading, intro and hint above them keep the page's container, so they line up with every other section. From 1024px to 1279px it's a 2 × 2 grid; below that, one column.
- **Studio shape:**
  - **Row (1280px and up):** square. The monitor spans the top with a 16:10 screen. A smaller tablet (52%) and phone (18%) are grouped in front of its foot and overlap only its bottom edge, so almost all of the screen shows.
  - **640px to 1279px:** wide (16:9). The monitor stands centred on its stand and foot, and the tablet and phone stand in front of its lower corners.
  - **Phones:** tall (4:5).
- **Card body:**
  - **Head:** the name with the trade under it, and "Visit site" beside them. In the row, "Visit site" folds to its arrow; its words stay in the accessible name.
  - **Facts:** under a hairline, Runs on Bgentic and the Services chips. They sit side by side on wide cards and stack in the row.
- **Card:** dark glass (raised navy, grain, the 1px edge, a deep navy shadow) with an 8px inset studio at 4:5.
- **Studio:** palette light. Cream falls from above onto a wall and settles into a navy floor. Warm cards use a sand wall; cool cards use cream mixed with light blue over navy-glow-deep. Neighbours alternate.
- **Devices:** a monitor, a tablet and a phone, each a raised-navy bezel lit along its top, showing the client's live site. The screenshots come from `npm run shots:clients`. Everything inside is sized in container units, so the composition holds at any card width.
- **Portrait:** a cut-out portrait dropped into `public/images/clients/<slug>/` stands at the right, and the devices close up to the left. See `docs/client-portraits.md`.
- **Device scale:** the devices take the studio nearly edge to edge. The monitor is 94% of its width with a 4:3 screen, and starts at the studio's top. The tablet (73%) runs right up to the phone (23%), which overlaps its edge, so they read as one cluster.
- **Card in hand (hover, or keyboard focus):** a light-blue 1px edge, a faint blue light under the card and a 4px lift, all in 260ms. The other cards step back to 62% opacity.
- **Scroll:** the card in hand scrolls its site down the monitor over 7s and returns in 0.9s. Reduced motion keeps it still.
- **Hint:** one quiet glass pill for the whole gallery, under the section heading. It reads "Hover a card to scroll through its site · Click to view it live" ("Tap a card to view the site live" on touch). Its light-blue dot pulses three times when the gallery comes into view.
- **Services:** the services each client uses show as chips that link to the service pages.
- **Studio click:** clicking the studio opens the live site. It's a pointer-only twin of "Visit site": out of the tab order and hidden from screen readers.
- **Below the studio:** the name (21px, 600), then a hairline and two facts: Trade and Runs on Bgentic, with 11px tracked labels. Then the glass "Visit site" action and the service chips, which link to their pages.
- **No proof claims:** no quotes, logos or results.

### Case Studies page (/case-studies, was /clients)
- **Gallery:** the home page's client gallery opens the page (navy, full width). Its title becomes the h1, with the page's own longer intro.
- **Client carousel:** "What we run for them.", on sand, recreated from 21st.dev @vaib215/stagger-testimonials (`stagger-testimonials.tsx`). There's one card per client, four in all.
  - **Cards:** square cards with the top-right corner cut, fanned across the band. Each has the client's logo on its own tile (navy or cream, to suit the logo), a "Runs on Bgentic" label and what we run for them (from `clients.ts`).
  - **Active card:** in the centre of the fan. It's the core navy with cream type (18.5:1) and sand for its label and byline (12.7:1), lifted 65px with a navy offset shadow.
  - **Layout:** the others fan across the band as in the original, alternating 15px up or down and tilted ±2.5°. With four cards, two sit on the left and one on the right; the user chose this over a symmetric stacked layout (2026-11-04).
  - **Movement:** a card click or the square arrow buttons (cream, turning navy on hover) rotate the row in 500ms until that card is centred.
  - **Phones:** 320px cards with tighter padding.
  - **Screen readers:** one polite live line with the centre card.
  - **Tokens:** `.stagger-paper` re-points them to cream cards on sand.
- **Quotes:** a card becomes a quote (quotation marks, credited to the person) only once that client approves its exact wording. It goes in `APPROVED` in `content/testimonials.ts`, and drafts to send are in `docs/client-testimonial-drafts.md`. Once any card is a quote, the heading becomes "In their words."
- **Close:** navy.

### Services (/services, one page)
Every service lives on this one page; the per-service pages were folded into it (2026-11-04). A link to a service is `serviceHref(slug)`, which gives `/services#slug`. Copy lives in `src/content/pages.ts`.
- **Bands:**
  1. **Navy hero:** the centred promise and the two actions, over the showreel.
  2. **Sand:** the connected showcase.
  3. **Navy:** the path ("How the six fit together").
  4. **Cream:** common questions.
  5. **Navy:** the close.
- **Showreel** (`reel-video.tsx`, 2026-11-12): the one-minute film in a 16:9 screen inside a dark frosted-glass bezel, with a faint blue glow behind.
  - **On the page:** it autoplays in view and loops, with nothing laid over it at rest. A poster (a still of the film at 0:46) holds the frame until the first frame plays, then dissolves into it. Under a mouse the film dims a little and a glass capsule rises into its middle, "Watch full screen", with a cream disc and a navy glyph. Where the browser won't autoplay at all, the capsule stays over the poster as "Watch the film 1:00". Under the bezel: the note, then pause/play, Mute/Unmute and Full screen as small glass pills.
  - **Full screen:** a click or tap on the film, or Full screen, opens it with sound (from the top unless the visitor was already listening). The film settles in from 95%, on its own navy-black ground so letterboxing disappears. A frosted top bar (close, the title and note, volume) and a floating glass dock (back 10 s, play/pause, forward 10 s, elapsed and remaining time either side of a scrubber) glide in from their edges. The scrubber is a hairline that thickens under the pointer, shows the part already loaded, grows a thumb, and floats the time a press would jump to. Untouched while playing, the controls and cursor fade after 2.6 s. Paused, a large glass play sits in the middle; at the end it offers Play again. Keys: Space/K, ←/→ 5 s, J/L 10 s, ↑/↓ volume, M, F or Esc.
  - **Touch and narrow screens:** the iOS layout. The transport sits large in the middle, each control on its own glass disc, the scrubber runs along the foot, and a tap shows or hides the controls. Android turns the film sideways; iPhone hands it to the system's own player.
- **Connected carousel** (`connected-showcase.tsx`), a replica of 21st.dev @arunachalam/connected-carousel. It runs nearly edge to edge (`.showcase-wrap`, the clients gallery's slim margin of `clamp(1rem, 2.2vw, 2.5rem)`) and reads as one navy (#0f141f) object on the sand band, with a single drop shadow under the whole silhouette. Everything in it scales with the screen's width, so it keeps its proportions at any size.
  - **Card:** the active service, about 40vw tall on desktop: 34rem to 54rem, never taller than the screen less 9rem (1272 × 783 at 1877px). The words column is `min(21vw, 28rem)`, so the extra width goes to the screen. A bold headline at the top, its one-line summary in the middle, and two small chips at the foot (the name, then the highlights). Beside them is the screen, shown whole (contained, never cropped) with a soft drop shadow, over a blurred wash of the same image so the space around it isn't empty. Only the SEO sample carries a tag ("Sample").
  - **Neighbours:** vertical pills either side, a taller one (about 7vw × 27vw, from 6.5 × 24rem) beside the card and a shorter one (about 5vw × 16.5vw, from 4.75 × 15rem) beyond it. Each holds its screen in a navy frame and is joined to the next by a curved navy neck. Inner pills show from 1024px, outer from 1440px.
  - **Changing service:** a tab, a pill or a `/services#slug` link swaps it. The words rise in, and the new screen opens over the old through an expanding clip-path aperture (0.7s).
  - **Tabs:** the service names under the card (CRM, Automations, Websites, SEO), the active one underlined by a navy line that fills while the carousel waits. It moves on every 6s while on screen, whether or not anyone clicks: picking a service restarts the count from it. The user asked for this, 2026-11-09, and removed the pause button. It holds only while keyboard focus is inside it, so someone tabbing through can read. Under reduced motion it never moves by itself.
  - **Smaller screens:** below 1024px, the card alone, the screen over the words.
  - **Screens** (`public/images/services/`): `crm.webp` (a lossless WebP of their PNG) and `automations.webp` were supplied by the user; `websites.jpg` is npptrafficsolutions.com.au, captured; `seo-sample.svg` is a designed sample.
- **Navigation:** every item, Services included, is a plain link. There's no dropdown. Clicking one lights it and lifts the new page in (see Navigation).
- **Path:** five dark glass stops, one customer's path from search to reorder. From 1280px they sit in one row, joined by a fine light-blue line through their icons. A stop whose service is in the showcase links back up to it. Ecommerce's stop and the closing "AI consultancy sits behind all five" strip are where links to those two land.

### Contact (/contact)
- **Bands:**
  1. **Navy:** the booking section.
  2. **Cream:** three "other ways in" paper sheets (email, log in, the plan), then common questions.
- **Reach sheet:** a cream paper card: a tile, a 21px title, a body line and an action naming its target. It lifts 3px on hover.

### The plan (/pricing and home 06)
One plan, quoted to each business (2026-11-23). It replaces the three priced tiers and the 21st.dev pricing block (the switch, NumberFlow prices, the 3D fan), which are archived byte for byte in `src/archive/pricing/` with a README on restoring them. Copy lives in `content/pricing.ts`.
- **Rules:** no prices, monthly rates, tiers or billing periods anywhere on the site. Never mention user limits, seats or AI credits. Every capability the three tiers listed stays listed. No free trial (dropped 2026-11-25). The way in is a quote, through /contact.
- **/pricing, navy:** one wide slab of navy glass (`components/pricing/plan-card.tsx`) opens the page. Refined to an Apple-grade finish the same day, at the user's request.
  - **Material (`.plan-glass`, shared with the home slab):** grain; a white sheen along the top 9rem; a faint light-blue light from the top left; a 1px edge lit light blue where that light lands, a fine white specular line along the top that fades at both corners, and faint white round the rest; a contact shadow, a soft lift and a deep wide shadow with a faint blue under-glow. Solid fills under reduced transparency; a plain border in forced colours.
  - **The offer, left (0.92fr):** a two-tone h1, "One plan." in cream and "Everything in it." in text-on-navy, each line on its own and sized to the column (container units) so it never wraps; the quote line; the one filled action, "Contact us for a quote"; the reply promise; "How quoting works" in three numbered steps (tell us, get your quote, we set it up with you), lit glass numerals joined by a fine light-blue rail; two facts (Sydney, AUD with GST). From 1024px wide and 50rem tall, the offer is sticky under the header, so it stays beside the list as it scrolls and settles level with its end.
  - **Everything in the plan, right (1.08fr):** six groups in two columns, read in rows (sales and customers, conversations, automation, marketing, websites and funnels, setup and support), each with a hairline over it, its drawn icon in a 36px lit tile (`.plan-icon`: the service icons' node glow at a smaller size), a cream name and the items in sand with light-blue checks. Setup and support carries "Scoped in your quote." A hairline that fades at both ends divides the two columns.
  - **The foot:** custom work (ERP connectors, trade portals, AI assistants) in the engineering strip's layout, set into the slab: a lit tile, a title and a line, and a glass "See our services". Below 1024px the slab stacks, the offer first, and the foot repeats the quote action, since the list above it runs several screens.
  - **Motion:** only the buttons answer the press. (The trial badge and its one sheen were removed with the trial, 2026-11-25.)
- **/pricing bands:** the plan on navy; the questions on cream; the close.
- **Home 06, cream:** "One plan. / Quoted to fit." in /pricing's two-tone lockup (navy, then slate), the intro, the filled action and a glass "See what's included" on the left. On the right the plan shows through the paper as a navy island (`.plan-island`): a small slab of the same glass, solid so it doesn't turn grey over cream, with a navy-tinted shadow, "Everything in the plan" and the six groups a line each with their lit tiles. It keeps the cream band between the clients and the close, so the bands still alternate. On phones the slab lifts in.

### Booking (/contact)
/contact opens on booking, over the hero's kinetic grid (`booking-grid.tsx`), which is lit from behind the calendar.
- **Two ways in, one or the other (2026-11-12, replacing two numbered steps that read as a sequence):** side by side from 1024px with "or" on a small glass pill in the gutter (a hairline running down from it); stacked below that with "or" across between them. Each has its own heading: an icon tile, a 21px title and a line on what to expect. The two headings share a height (CSS subgrid), so the calendar and the form start level.
  - **Book a discovery call** (calendar icon): Bgentic's own booking widget, embedded as given in a dark glass frame. Its script sizes the iframe.
  - **Send a quick message** (message icon): the enquiry form in the contact card, its button "Send message". It goes to the CRM through `/api/enquiry`, with a reply by email within one business day.
- **Below:** the other ways in and the questions, on cream.

### Footer (site-wide)
The 21st.dev "cinematic" motion footer (`src/components/ui/motion-footer.tsx`), in the site's fonts and tokens.
- **Curtain reveal:** from 768px wide and 700px tall, it sits fixed under the page, and the last section scrolls away to reveal it. Smaller screens get it in the normal flow.
- **Motion:** a giant BGENTIC and the heading ("Get your hours back.") rise in on a scrubbed GSAP ScrollTrigger. The pills lean toward a fine pointer.
- **Content:** the two ways to start (book a call, see the plan), the six services, the other pages, the inbox, log in, the legal pages, and the company line with ACN and ABN.
- **Bottom bar:** three columns from 768px, so the "Built and run in Sydney, NSW" badge is truly centred. The company line is on the left and back to top is on the right. Phones stack them.
- **Light theme** (2026-12-22): flat. The pills are cards (#FCFAF7) with a navy hairline and no blur or shadow; the tilted marquee is a band of the alternate tone with no shadow under it; the heading runs from the ink into the body colour with no glow; there is no aurora (a blue haze on the cream read as a cool grey smudge).
- **No credit line** (2026-11-10): the designer/developer credit was removed; nothing replaces it.
- **Legal and plan links:** Terms of Service and Privacy Policy go to this site's own `/terms` and `/privacy`; "See the plan" goes to `/pricing` (it was "Start a free trial" until the trial was dropped, 2026-11-25).

### Legal pages (/terms, /privacy)
The Terms of Service and the Privacy Policy, word for word (`content/legal.ts`, version 1.0, effective 11 August 2026; locked, change only with sign-off), set by one layout (`components/legal/legal-document.tsx`). A navy opening: the title, the company line and the version in slate, the intro as a lede, and (for the terms) the key clauses as glass chips. Then the document on cream at a 46rem measure: the contents in a sticky 15rem column from 1024px (folded into a paper card above the text on phones); each section an anchor (`#s-07`, `#s-13a`, `#schedule-1`) under a hairline, its number in tabular slate before the title; bold lead-ins in ink; lists with small light-blue marks (lettered lists without); the three "read this" callouts lifted on paper; tables ruled with hairlines and scrolling sideways on phones; email addresses and phone numbers link themselves. A closing block with the company's details and a link to the other document.

### About (/about)
Every word is in `content/about.ts`, and the people are in `content/team.ts`; styles in `styles/about.css`, which only /about loads (imported by `app/about/page.tsx`, so the other pages don't wait for it), except the team's profiles, which are in `styles/team-profile.css` (below). The page is indexed, with a Person schema for each team member (`image` once they have a photo). Each band has its own layout, so the page reads as a sequence rather than one pattern repeated: 2026-12-07, a bento and a stepped story stage replaced the ledger and the photo spread; 2026-12-08, the team became a photo grid; 2026-12-08, second pass: the story's lead, founders and chapters, What we do as a numbered index, the compact team grid with profiles that open like the Dock, and the clients as a short band; 2026-12-08, third pass: What we do became a deck of stacking cards, the team cards grew about 17%, and the clients band took a full-width row of tiles; 2026-12-09, /about's styles moved out of the shared stylesheet into their own, and only a team card with something to open (a profile or a LinkedIn) reacts to hover. The copy didn't change in any pass, only its layout and emphasis.
- **Bands, in order:**
  1. **Navy:** "We build it. Then we stay." beside a `.plan-glass` company card: the logo and the company's real facts (name, city, ACN).
  2. **Cream:** how Bgentic started, read beside a stage that changes as you read (`origin-story.tsx`, `story-steps.tsx`, `story-chapters.tsx`).
     - **Layout:** the words on the left, the stage (the panel) on the right, centred under the menu bar. On phones and tablets the words come first, in this order: the lead, the founders, the second paragraph, the chapters, the badge, then the panel.
     - **Lead:** the first paragraph, set as a display lead: Geist 500, 23px on phones to 30px on desktop, tight leading, ink, up to 30 characters a line. Still a `<p>`.
     - **Founders:** two paper pills above the second paragraph, one for each `founder: true` in `content/team.ts`: a 44px round portrait (Bayan's photo; John's silhouette until his photo is in), the name and the background. Each links to the founder's card in the team (`#bayan`, `#john`) and lifts 2px on hover.
     - **Chapters:** the last four paragraphs, set in from a 2px rail that fills with light blue as they're read (only its transform moves). The chapter being read is ink, the others rest at 64% (the body colour's weight, 6.2:1 on cream), on the same reading line the stage steps on. The rail listens to the scroll only while the chapters are near the screen.
     - **Marks:** six phrases set in ink at weight 500, so the story can be skimmed (`story.marks` in `content/about.ts`; each must appear exactly once in the story, or the page won't build).
     - **Badge:** a small white card under the chapters, five gold stars and "75 Google reviews". Hidden from screen readers: the paragraph above says it in full.
     - **Stage:** six everyday pieces of work as cream cards. Step 1: scattered, tilted, flagged red, the order with its duplicate behind it. Step 2: they settle into rows inside one glass window, each flag turning to what happened instead. Step 3: the window says Running and the kinds of business it runs for come in beneath.
     - **Steps:** `StorySteps` sets `data-step` as each chapter crosses a reading line, a little below the middle on a wide screen and under the docked stage on a phone. The default is the last step, so without script the finished system shows. The pieces travel on `--ease-settle`, 45ms apart, and the flags change once they've landed. This is the page's one authored moment.
  3. **Navy:** What we do, as a deck of six compact cards that stack as the page scrolls; no icons (`what-we-do.tsx`).
     - **Layout:** from 1024px the eyebrow and heading stay in view on the left (about 5 of 12 columns), level with the first card, while the deck passes on the right (7 of 12). Narrower, the heading sits above it.
     - **Card:** opaque lit navy (the story stage's material), a 22px squircle (20px on phones), one height for all six: 192 to 200px on desktop, 248px on phones. Its number (01 to 06, light blue, tabular, decorative: the list is ordered) beside the title (above it on phones), the title (Geist, 20 to 24px, cream) linking to the service on /services (`/services#crm`), underlined only on hover and focus, its text in the body colour, and the matching guide on the blog in light blue with an arrow at the foot. The card itself isn't a link, so the two links never nest; the arrow moves 4px on hover and focus.
     - **Deck:** each card is `position: sticky`, stopping 16px lower than the one before (10px on phones), so the next slides up over it and the six end as a stack with their tops showing; a soft shadow above each card separates it from the one beneath. Where the browser has scroll-driven animations (CSS only), the card being covered shrinks to 0.96 from its top and dims under a navy veil (to 50%) as the next one arrives. The timeline is the list's (`view-timeline: --offer-deck`, since a stuck element's own `view()` doesn't move), and each card's range is worked out from its index, the card height, the gap and the step, which is why the cards share one height. Elsewhere, and with reduced motion, the deck stacks without the shrink and the dim. A card holding keyboard focus comes to the front, full size and undimmed.
  4. **Cream:** How we work: what we stand for, as a bento of four pictured tiles (`components/about/principles.tsx`).
     - **Layout:** the heading and intro split across the top from 1024px. The grid has 12 columns from 1024px (7 + 5, then 5 + 7), so the two wide navy tiles ("We stay", "Plain and specific") sit on a diagonal with the two paper tiles. From 768px the paper pair shares a row between them; on phones it is one column.
     - **Tile:** the rule in Geist (28–40px, weight 600, -0.04em) and its reason in body text, over a picture of it at work. Paper tiles use `--paper`; navy tiles are lit from the top left.
       - "We stay": the method on a rail; the line runs on past Support and off the tile, with a live status card above.
       - "We show it working": missed call, text sent and booked, arriving on a navy screen.
       - "People first": the team's own initials in focus, with blurred software behind.
       - "Plain and specific": an example plan on a cream sheet, its last row the thing we'd leave to a person.
       - Anything that looks like real data carries an **Example** tag.
     - **Motion:** each picture plays once as its tile enters (RevealScope). The rail draws, the notifications drop in on the spring, the software racks out of focus and the plan's marks tick in. The words never move.
  5. **Navy:** the team, a compact photo grid: faces first, words when asked for (`team-section.tsx`, `team-profiles.tsx`; the look adapted from 21st.dev's "Team 02", built in the site's own tokens, with no component installed).
     - **Head:** the section's eyebrow ("The team") and heading ("The people behind Bgentic"), left-aligned in the page's column like the other About sections, then one line in the intro style (`.t-lede`, `team.intro` in `content/about.ts`), on one line from 768px.
     - **Layout:** one grid of everyone in `content/team.ts` order. From 1024px it's one row that leaves the page's column: the window's full width, the cards kept in from the edges by the side margin (`--gutter`) and centred where they fit with room to spare, each 216 to 264px, a column per person. Where they don't fit at 216px (five: windows under about 1260px) the row scrolls sideways with scroll snap, card by card, the window's edge cutting the next card; it never wraps. Three across from 768px (up to 260px each), two below that (the grid no wider than two 260px cards), a short last row centred.
     - **Card:** only a 4:5 photo frame (18px squircle, clipped, the glass edge drawn over it) with the name (Geist 600, 16px) and the role (14px) beneath. The photo is `next/image`, `fill` and `object-cover`, lazy, `sizes="(min-width: 640px) 272px, 50vw"`; the profile shows the same file at the same sizes, so it's already loaded.
     - **No photo yet:** the frame is lit navy (the avatar's navy, since `--b-navy` resolves to grey under the site's dark theme) with a neutral head-and-shoulders silhouette in a lighter navy, 60% of the frame's height, standing on its foot. No text, `aria-hidden`. Setting `photo` and `photoAlt` in `content/team.ts` is the only change a new photo needs.
     - **Hover and keyboard focus:** the photo eases to 1.03 (400ms) under a navy shade, strongest at the foot (300ms fade), that brings up a small background tag (11px), "View profile →" (13px, only with a bio) and a round cream LinkedIn button (only once `linkedin` is set). Words on the shade are cream on 82–94% navy, over 9:1. Touch screens show a round 44px "+" at the photo's top right on cards with a bio instead.
     - **Profile:** anyone with a bio has one. The whole card is a button ("View profile: <name>") that opens a modal `<dialog>`: a centred panel up to 760px from 640px (photo left, words right), a sheet from the foot of the screen on phones (a smaller photo above). It holds the name, role, background tag, the full bio and the LinkedIn link, and closes on ×, Esc or the backdrop, handing focus back to the card. The page doesn't scroll behind it. It follows the theme: navy glass in dark; in light a card (#FCFAF7) with the theme's ink and body text, a hairline and no shadow, over a warm veil (#403E47 at 45%). The profiles are rendered closed in the server HTML, so the bios are in the page for search and AI assistants.
     - **How it opens:** like the macOS Dock. The profile grows out of its card, from the card's own place and size, on a soft spring that runs a touch past and settles (`cubic-bezier(0.2, 0.9, 0.25, 1.12)`, 440ms), while the backdrop fades in (320ms) with a 6px blur; its words follow once the panel has nearly arrived. Closing shrinks it back into the card (380ms). Where the browser has view transitions, the card's photo and the profile's travel as one picture and the card's frame becomes the panel (the site's page transition is set aside for it, and the menu bar stays put); elsewhere the panel is measured and moved with transforms (FLIP). On phones the sheet rises on the same spring (460ms) and drops (360ms). While a profile is open its card's place stays empty. A click during the 0.4s move is ignored where it moves by view transition (Chrome holds back clicks while one runs).
     - **Its styles load after the page:** a profile is only seen once it's opened, so its styles (`styles/team-profile.css`, about 1.7KB) aren't in the stylesheet every page waits for. They load once the page has loaded and is idle, or as soon as a card is pointed at or focused; opening waits for them (4s at most, for a stalled network). A closed `<dialog>` is hidden by the browser, so nothing shows unstyled. The file is deliberately outside any cascade layer (adding a layered stylesheet makes Chrome restyle the whole page as it arrives); nothing else styles the profile, so keep utility classes off it.
     - **Anchors:** `#team` on the section and each card's id (`#bayan`, `#john`, ...) for the bylines, the story's founders and the Person schema, clear of the menu bar. Arriving by one rings the photo in light blue for 1.5s.
  6. **Sand:** the clients (`clients-strip.tsx`), 80px above and below on desktop (68px on tablets, 56px on phones). Across the top, the eyebrow and heading (36 to 38px on desktop, 28px on phones, one line on desktop) on the left and "See the case studies →" on the right, on the heading's last line; on phones it drops under the heading. Beneath, each client's logo on a tile of its own (navy or cream to suit the logo, as on /case-studies' feedback cards) with its name (14px) under it, linking to the client's card on /case-studies (`/case-studies#client-<slug>`): four equal tiles across the full width from 768px (104px tall from 1024px, 88px below), two by two on phones. A tile lifts a little on hover. Logos keep their proportions (`object-contain`), set in the middle of the tile with room around them.
  7. **Navy:** the close (`components/site/page-close.tsx`).
- **Reduced motion:**
  - Nothing draws, drops, racks or rises; every scene is in its final state.
  - The story still steps, without the travel. The chapters' rail doesn't fill and every chapter is in the body colour.
  - The live dots don't ping, and the Support line's light doesn't travel.
  - The founders, the guide arrows of What we do and the client tiles don't move; What we do's cards still stack as the page scrolls but don't shrink or dim; the team's photos don't zoom, and the arrival ring holds and goes without fading.
  - A profile only fades in and out, in 150ms, backdrop included.

### Blog (/blog, /blog/[slug])
Copy is in `content/blog.ts`, and each article is a file in `content/posts/` written in light markdown (`lib/markdown.ts`). Styles are in `styles/editorial.css` ("blog"). Placeholder articles are tagged and `noindex`, and so is the listing while every article is one.
- **Listing:**
  - **Navy:** the title and the topic filter, a strip of navy glass like the menu bar with the chosen topic on its frosted capsule. The capsule glides on the settle spring. On phones the strip scrolls sideways.
  - **Topics:** filtering rewrites `?category=` in place, with no navigation and no page sheet.
  - **Cream:** the featured article as a wide card (All only), then the grid: three columns from 1024px, two from 640px.
  - **Cards:** paper cards whose covers are navy islands. An article with a `heroImage` shows its photo there (`object-cover`, easing to 1.025 on hover like the diagrams); one without shows a hairline diagram of the topic with one light-blue path. The three launch articles have real photos (`public/images/blog/<slug>.jpg`, 1600×900, Unsplash and Pexels, credited in each post file): natural light, a slightly warm grade, no logos or readable text, nobody looking at the camera. The share images stay the drawn cards at `/og/blog/<slug>`.
- **Article:**
  - **Navy header:** the back pill, the topic badge (linking to the filtered list), the title, the excerpt as the lede and the byline. The cover's bezel straddles the navy/cream edge.
  - **Body on cream:** a 46rem column shared with the header, with each block held to a 42rem measure. Slate text at 17px on 1.75 leading, light-blue list marks, numbered steps on navy discs, callouts on paper and pull quotes between hairlines.
  - **Closing card:** an `.eng` navy island with the one filled action.
  - **Keep reading:** three related articles on sand.
  - **Status:** an address that isn't an article returns a real 404 (`ensureStatic = "navigation"`).

### The close (home 07, and /services and /pricing)
The enquiry form, and under it the other way in: an engineering-strip card, "Rather talk it through?", whose glass "Book a call" goes to the calendar on /contact.
- **Marquee:** a tilted marquee of the services runs across the top. It pauses under the pointer and is hidden from screen readers.
- **Reduced motion:** nothing moves.
- **GSAP:** the footer is the one place it's used, added at the user's request (2026-11-04). It isn't in the page bundle: it's fetched once the page has loaded and gone idle (`src/lib/idle.ts`), or straight away where the footer starts within two screens of the top, so the reveal is always wired before it can be seen. The pricing switch's confetti and the home film's 9 MB source load the same way (2026-11-09). The reveal is built only while the footer is within a screen and a half (it's clipped out of sight further away, and this keeps ScrollTrigger off every other scroll), and it re-measures whenever the page above changes height, including on every move to another page: the footer lives in the layout and outlives each page (2026-11-09).

### Ink Orb (signature)
The InkOrbit sculpture: a fixed-size point cloud (2,800 core points and 16,000 grains on desktop) of ink loops and bridges in pale sky with a sky-400 accent and a glass core (a glowing glass ball: the original design, restored 2026-11-10 in place of a turning capital B; a soft glow round it brightens on each beat), drawn on black and `screen`-blended over the stage. Any two seeds morph grain for grain, so the orb can reforge from the hero form to the hub form once, at the dock. Touch and narrow devices draw a lighter tier (5,600 grains, 30fps). Its idle spin comes to rest after 3.2s, and it fades out over any text block it would cover.

**Travel.** Only at 1024px and up with hover and motion allowed, decided by one CSS media query that the controller reads; there is no JS-only mode. The orb's layer goes sticky for the stage and a scroll position maps to four keyframes measured from the layout: K0 the hero's right column, K1 the spine of 01 (90% opacity, drifting up as rows pass), K2 docked at the hub of 02 (pinned), K3 receding to 86% of the dock size as the services settle, then fading out. A critically damped spring (stiffness 130, damping 23; about 0.35s, no overshoot) carries position, zoom and opacity between them, with the ease-in-out curve on movement and the ease-out curve on arrivals. Low-passed scroll velocity adds spin and tilt.

**Static.** Everywhere else, including reduced motion, the orb sits still in the hero slot and only renders while the hero is on screen; 01 and 02 read as plain, fully lit lists.

### Motion system
- **Curves:** ease-out `cubic-bezier(0.23, 1, 0.32, 1)` for arrivals and state changes; ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)` for on-screen travel; the drawer curve `cubic-bezier(0.32, 0.72, 0, 1)`; and three springs sampled into `linear()` (spring, settle, pop) that fall back to ease-out where `linear()` is unsupported.
- **Durations:** press 120ms, quick 160ms, sheet 220ms, spring and travel 280ms, panel 320ms.
- **Scroll-driven reveals:** pure CSS `view()` and named view timelines, inside `@supports (animation-timeline: view())`. 01 rows rise 12px and fade in from entry 0% to cover 28%, and their rules draw from entry 40% to cover 42%. In 02 the section pins for one viewport (a 200svh track); each node lights across an 8% slice of the pin, staggered 10% apart from 8% to 66%, and the close rises in from 70% to 84%.
- **The window lift (home, "Every tool you juggle"):** the app's window lies back 45° and lifts upright with the scroll (`container-scroll-animation.tsx`). The lift is eased in and out along the scroll (smoothstep), so it starts gently and settles flat gently, Since 2026-11-10 it runs on the compositor where the browser has scroll timelines (Chrome and Edge 115+, Safari 26+): the same curves for the window, the headline and the live desk are sampled every 3px of scroll into keyframes on a view timeline over the track (inset 0, so scroll-padding doesn't shift it), so they move in the same frame as the scroll, off the main thread, and the browser's own smooth scrolling rounds off wheel steps. Angles, scale, distances and the scroll range are unchanged (checked against the main-thread version at 37 positions on desktop and phone: within 0.6px). Each animation ends where its motion does and is detached 250ms after the scroll has moved on (reattached within 48px of coming back), so once landed the window has no layer of its own and the flat app is drawn crisp. Elsewhere framer runs the same curves through a critically damped spring (stiffness 900, damping 60, mass 1), trailing the scroll by under 0.1s, with `will-change: transform` while it tilts, dropped 250ms after it lands flat.
- **Phones (below 640px only, 2026-11-12, at the user's request; nothing reaches a wider screen):** the "phones: scroll motion" section of depth.css.
  - **Stacking cards** (`.stack`): Where the week goes, Six services, How we work and /services' path. Each card is sticky under the header (84px), 14px lower than the one before, so the next slides up over it and every edge beneath stays in view; it unravels in reverse going back up. A covered card eases to 95% and takes a faint shade while the next one slides over it, driven by the next card's view timeline and finishing as it lands. How we work's numbers move inside their cards (top right) and the rail hides; the path's glass stops go solid.
  - **Sydney businesses:** a swipe row, one card at a time (82vw, centred, the next peeking), the cards either side easing to 92% and dimming, and four dots above the row's right edge that follow it.
  - **The lift** (`.lift`: the home page's plan sheet, the contact page's ways in): each card rises 2.5rem and comes upright from 14° as it scrolls in, done within its first 20rem.
  - All of it is CSS: native sticky and scroll-snap, with scroll timelines where supported. Under reduced motion the stacks still stack and the row still swipes; nothing recedes, scales or lifts.
- **Reduced motion:** no orb fade-in, no travel or pin, no scroll reveals, and no transitions on the header, rail or skip link. Everything is shown in its final state. Print shows every reveal finished and hides the orb, rail and header.

## Do's and Don'ts

### Do:
- **Do** keep exactly one filled light-blue action per view; its partner is glass, on navy or on paper. In the light theme the filled action is navy with a cream label and its partner an outline.
- **Do** part light-theme sections by tone (page, band, deeper band) and surfaces by a hairline, with every colour from the light ladder.
- **Do** alternate the bands (navy, then cream or sand) and keep each band one material; mark a new light band `.paper` (cream) or `.paper .paper-sand`.
- **Do** verify every text pair at WCAG 2.2 AA: cream on navy 18.5:1, text-on-navy 6.1:1, light blue on navy 5.35:1, slate on cream 6.3:1, slate-on-sand 6.0:1, navy on light blue 5.35:1.
- **Do** gate any travelling or pinned motion on `(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)`, in CSS first.
- **Do** use native scroll, sticky pins, CSS scroll timelines and the one critically damped spring for motion.
- **Do** use the spine rail's numbers as the page's section index; that is where numbering lives.
- **Do** keep danger and success to small marks and fading 1px rules beside text.

### Don't:
- **Don't** add an animation library; the orb controller is plain DOM and the reveals are CSS. framer-motion is already a dependency (the app window uses it); reach for it only where a component brings it.
- **Don't** put eyebrow or kicker labels over headings, numbered or otherwise; the numbered spine is a navigation rail, not a heading ornament.
- **Don't** reuse the technical grid outside the hero stage; it is pinned by the brief to the orb.
- **Don't** invent colours outside the brand palette and its named mixes, or edit `tokens.css` values in place.
- **Don't** set light blue text on cream or sand (3.5:1 and 2.4:1), or white text on light blue (3.7:1).
- **Don't** animate the h1 on load, or let anything that starts on its own move for more than 5 seconds.
- **Don't** set display type in a second face; Inter Variable carries every level.
- **Don't** use pure white or a blue-tinted white (#FFFFFF, #F4F6FA) as a light-theme ground, or give anything an outer shadow in the light theme (the menu bar and its sheet are the one exception).
