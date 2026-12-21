---
name: MamulAI
description: Ամեն առավոտ՝ այն ամենը, ինչ մամուլը գրել է Ձեր մասին. Armenian press monitoring for public figures and organizations.
colors:
  night: "#0c0c0c"
  night-ink: "#f3f1ea"
  night-mute: "#9b988f"
  night-line: "#262626"
  paper: "#ffffff"
  paper-soft: "#f5f4ef"
  ink: "#0f0f0f"
  ink-mute: "#5a5a5a"
  rule: "#e3e1da"
  highlighter: "#ffdf2e"
  press-red: "#ff4a3d"
  link-blue: "#2153e0"
  positive-green: "#0f8a4f"
  dark-bg: "#111111"
  dark-paper: "#1a1a1a"
  dark-ink: "#f2f0e9"
  dark-mute: "#a8a59d"
  dark-rule: "#2c2c2c"
  dark-blue: "#7da0ff"
  dark-green: "#4fd18f"
typography:
  display:
    fontFamily: "Noto Serif Armenian, Noto Serif, Georgia, serif"
    fontSize: "clamp(40px, 6vw, 72px)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Noto Serif Armenian, Noto Serif, Georgia, serif"
    fontSize: "clamp(32px, 4.6vw, 52px)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "Noto Serif Armenian, Noto Serif, Georgia, serif"
    fontSize: "clamp(44px, 6vw, 80px)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Noto Sans Armenian, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Noto Sans Armenian, Noto Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1
rounded:
  tag: "6px"
  field: "10px"
  card: "18px"
  panel: "20px"
  pill: "999px"
spacing:
  gutter: "max(5vw, 16px)"
  band: "clamp(56px, 8vw, 112px)"
  container: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.highlighter}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-line:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  nav:
    backgroundColor: "{colors.night}"
    textColor: "{colors.night-mute}"
  highlight-mark:
    backgroundColor: "{colors.highlighter}"
    textColor: "{colors.ink}"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "28px"
---

# Design System: MamulAI

## Overview

**Creative North Star: "The Night Desk"**

MamulAI looks like the newsroom night desk where the morning press review is made: black desk light, newsprint, and a yellow highlighter that finds one name on the page. Every page should feel like a working monitoring console for busy public people, not a generic SaaS template. The highlighter is the brand: it marks the reader's own name, the key phrase of a headline, and the one primary action.

Night bands (the hero, the page header, the closing call to action, the footer) frame newsprint-white middle sections where the reading happens. Broadsheet serif headlines carry authority; a plain sans carries everything people read and use.

**Key Characteristics:**
- Night black framing bands, newsprint white reading sections.
- One highlighter yellow, used to mark, never as a background wash.
- Broadsheet serif for headlines and figures, sans for text and UI.
- Live product evidence (the console, real source lists, real counts) instead of stock imagery.
- Armenian first: polite address forms «Ձեր» and «Ձեզ» always capitalized.

## Colors

A press palette: black, newsprint, one highlighter, and two signal colors reserved for meaning.

### Primary
- **Highlighter** (#ffdf2e): marks names and key phrases (`.hl`, `mark`), the primary button, the logo box and the recommended plan. Text on it is always ink (#111 or #0f0f0f).

### Signal
- **Press red** (#ff4a3d): critical coverage and urgent alerts only.
- **Positive green** (#0f8a4f light / #4fd18f dark): positive tone and the live dot only.
- **Link blue** (#2153e0 light / #7da0ff dark): neutral tone, focus rings and text links on hover.

### Neutral
- **Night** (#0c0c0c) with **night ink** (#f3f1ea), **night mute** (#9b988f) and **night line** (#262626): every dark band.
- **Paper** (#ffffff), **paper soft** (#f5f4ef), **ink** (#0f0f0f), **ink mute** (#5a5a5a), **rule** (#e3e1da): reading sections. Dark-mode equivalents come from `light-dark()` tokens in `:root`.

**The One Highlighter Rule.** Yellow appears once per view as a mark or a primary action. Never tint whole sections yellow, never use it for decoration.

**The Signal Rule.** Red, green and blue carry tone (critical, positive, neutral) and nothing else.

## Typography

**Display font:** Noto Serif Armenian (fallback Noto Serif, Georgia): broadsheet headlines and big figures, weights 800–900.
**Body font:** Noto Sans Armenian (fallback Noto Sans, system-ui): text, navigation, forms, weights 400–800.

### Hierarchy
- **Display** (800, clamp(40px, 6vw, 72px), 1.06, -0.02em): one per page, the page H1.
- **Headline** (800, clamp(32px, 4.6vw, 52px), 1.06): section H2.
- **Figure** (900, clamp(44px, 6vw, 80px), 1, tabular numerals): counts and times in the facts strip and prices.
- **Body** (400, 17px, 1.6): reading text; keep paragraphs under about 70 characters.
- **Label** (700, 15px): buttons, navigation, form legends.

## Layout

Content sits in a 1240px container with `max(5vw, 16px)` side gutters. Sections are full-width bands with `clamp(56px, 8vw, 112px)` vertical padding, alternating night and paper. Desktop navigation collapses into a «Մենյու» button at 780px; on phones the header shows logo, «Փորձել», «Մենյու» in that order.

Pages: Գլխավոր, Ինչպես է աշխատում, Գներ, Աղբյուրներ, Հարցեր, Մեր մասին, Գրանցում, plus legal pages. Every page except Գրանցում ends with the same closing band leading to Գրանցում.

## Elevation & Depth

Mostly flat with tonal layering (night vs paper). Two depth languages exist:
- **Product objects** (console, email, PDF, personal page mockups) float with long soft shadows and a gentle 3D tilt that flattens as they reach the centre of the screen.
- **The press stamp:** hard offset shadows (`4px 4px 0 #111`, hover `6px 6px 0 #111`, recommended plan `8px 8px 0 #111`) on the primary yellow button and the recommended plan card only.

## Shapes

Pill buttons and chips (999px), cards 18–20px, fields 10px, small tags 6px. The logo box is a skewed (-8deg) yellow block.

## Components

- **Logo:** skewed yellow box with «Մամուլ» in serif, followed by «AI» in sans. Text in the box is always ink.
- **Primary button:** highlighter fill, ink text, 2px ink border, pill, press-stamp shadow. Label names the action («Փորձել 7 օր անվճար», «Ուղարկել հայտը»).
- **Line button:** transparent, 2px current-color border, pill.
- **Highlight mark:** yellow band behind the reader's name or key phrase (`.hl`), clipped per line.
- **Console:** dark card showing live mentions, tone bar and alerts; the signature component.
- **Plan card:** white card; recommended plan in highlighter yellow with the press-stamp shadow.
- **Page header:** night band with breadcrumb, H1 and lead paragraph.
- **Closing band:** night band, headline with highlighted «Ձեր մասին», primary and line buttons.

## Do's and Don'ts

### Do:
- **Do** capitalize «Ձեր» and «Ձեզ» and use Armenian punctuation (։ and ՞ in the right place).
- **Do** show real product evidence: real counts, the real source list, real screenshots of digests.
- **Do** keep yellow for one mark or one action per view.
- **Do** keep every text at 4.5:1 contrast or more (3:1 for headings 24px and up).

### Don't:
- **Don't** invent figures, testimonials or client logos.
- **Don't** add gradients, glass effects or decorative yellow backgrounds.
- **Don't** use red, green or blue for anything except tone.
