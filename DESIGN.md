---
name: Flip the stock market
description: A buyer's guide to SPX6900, set like a product-testing magazine's ratings issue.
colors:
  yellow: "#ffd60a"
  yellow-tint: "#fff3b0"
  ink: "#111111"
  ink-soft: "#3b3a33"
  paper: "#fbfbf8"
  red: "#d90429"
  on-ink-soft: "#d8d5c4"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, sans-serif"
    fontSize: "clamp(3.1rem, 10.2vw, 9.25rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  display-inner:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, sans-serif"
    fontSize: "clamp(2.6rem, 7.4vw, 6.5rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, sans-serif"
    fontSize: "clamp(1.9rem, 4.4vw, 3.6rem)"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  section-head:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, sans-serif"
    fontSize: "clamp(1.6rem, 2.9vw, 2.3rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, sans-serif"
    fontSize: "clamp(1.4rem, 2.1vw, 1.9rem)"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  item-title:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 900
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  deck:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "clamp(1.15rem, 1.7vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.32
  body:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  note:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  ui:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 900
    letterSpacing: "0.06em"
  column-head:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "0.05em"
  figure:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, sans-serif"
    fontSize: "clamp(1.7rem, 3.2vw, 2.6rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1rem, 3.4vw, 3rem)"
  band-top: "clamp(2.75rem, 6vw, 5rem)"
  band-bottom: "clamp(2rem, 4vw, 3.25rem)"
  row: "1rem"
  box: "1.1rem 1.25rem"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.1rem"
  button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.1rem"
  button-solid-hover:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
  button-big:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
    padding: "0.95rem 1.5rem"
  button-small:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "0.5rem 0.8rem"
  masthead:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    padding: "0.7rem {spacing.gutter}"
  cover:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
  fit-box:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.none}"
    padding: "1.1rem 1.25rem 0.6rem"
  checkbox:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
    size: "1.5rem"
  checkbox-checked:
    backgroundColor: "{colors.red}"
  chart-row-lead:
    backgroundColor: "{colors.yellow-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  pick-flag:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    typography: "{typography.column-head}"
    padding: "0.3rem 0.6rem"
  rating-disc:
    size: "28px"
  calculator:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "1.1rem 1.25rem 1.2rem"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink-soft}"
    typography: "{typography.note}"
---

# Design System: Flip the stock market

## Overview

**Creative North Star: "The Ratings Issue"**

The site is one issue of a product-testing magazine, and the only product in it is SPX6900. A black masthead runs across the top, a process-yellow cover carries a very large headline, and the pages after it are paper white, ruled in ink. Every place that sells the coin gets one full-width ruled row in a ratings chart, marked with red discs. The reader is trusted to read a chart and decide.

The system is dense and flat. There is no page container: bands run edge to edge and only a fluid gutter holds the type off the sides. Structure comes from three weights of ink rule and from three grounds (yellow, paper, ink) that change by band. Headlines are Libre Franklin at its heaviest, set tight; explanations are Besley, a text serif, at reading size. The voice of the layout is plain and slightly dry, the same as the copy.

It is not a crypto landing page. The build has no dark-glow ground, no coin logo as hero, no gradients, and no grid of equal exchange cards.

**Key Characteristics:**
- Three grounds: yellow cover fields, paper pages, ink bands. One red.
- Full-bleed bands divided by ink rules (1px, 3px, 6px). No container, no shadows, square corners.
- Heavy grotesque for names and headlines, serif for decks and notes.
- Comparison is a table of ruled rows with disc ratings, never a set of cards.
- One piece of motion: chart rows slide to their new place when the reader ticks a box.

## Colors

A printed three-color job: process yellow, ink black and paper, with one red used only to mark things.

### Primary
- **Cover Yellow** (`yellow`): the ground of the home cover, every inner page head and the "short way to buy" band. On ink it becomes the accent: band headlines, the SPX6900 column of the spec table, the calculator's result, the active word in the masthead name, the footer's top rule.

### Secondary
- **Ratings Red** (`red`): the rating discs, the pick flag, the ticked checkbox, and the reason a place does not fit. It is also the feedback color: focus outline on light grounds, the underline of a hovered link, and the solid button on hover.

### Neutral
- **Ink** (`ink`): all text on light grounds, every rule, the masthead, the road-test band and the footer.
- **Soft Ink** (`ink-soft`): serif notes under a name or beside a list item on paper.
- **Paper** (`paper`): the page ground and the fit box. Slightly warm, never pure white.
- **Pick Tint** (`yellow-tint`): the ground of the one chart row that leads, and the hover fill of an unticked checkbox.
- **White** (`white`): text and box borders on ink, and the ground of the ratings sidebar on inner pages. In the stylesheet it is a literal, not a custom property.
- **Soft Paper on Ink** (`on-ink-soft`): decks, row labels and notes on ink grounds.

### Named Rules
**The One Red Rule.** Red marks; it never fills a band or sets a headline. If a surface needs a second accent, it does not get one.

**The Ground Swap Rule.** On paper and yellow, text and rules are ink. On ink, text is white, the accent is yellow, the focus outline is yellow and secondary text is Soft Paper on Ink. Yellow text never sits on paper, and red text never sits on yellow.

## Typography

**Display Font:** Libre Franklin (with Franklin Gothic Medium, sans-serif)
**Body Font:** Besley (with Georgia, serif)
**Label/Mono Font:** Libre Franklin for labels. Contract addresses use the system monospace stack at 0.9em.

**Character:** A newsstand grotesque at weight 900 shouts the facts, and an old-style slab serif explains them in a calm voice. All numbers are tabular (set once on the body).

### Hierarchy
- **Display** (900, clamp(3.1rem, 10.2vw, 9.25rem), 0.88, -0.04em): the home cover headline. Inner page heads use a smaller clamp (2.6rem to 6.5rem) and cap at 13em wide.
- **Headline** (900, clamp(1.9rem, 4.4vw, 3.6rem), 0.98, -0.035em): one per band, at most 18em wide.
- **Section head** (900, clamp(1.6rem, 2.9vw, 2.3rem), 1.05, -0.03em): headings inside long-form inner pages.
- **Title** (900, clamp(1.4rem, 2.1vw, 1.9rem), 1.1, -0.02em): a place's name in a chart row.
- **Item title** (900, 1.35rem, -0.015em to -0.02em): step headings, wallet and place names in ruled lists. FAQ questions sit just under it at 1.25rem.
- **Deck** (Besley 400, clamp(1.15rem, 1.7vw, 1.5rem), 1.32): the sentence under a cover headline, at most 34em. Band decks run a step smaller (to 1.3rem, 36em).
- **Body** (Besley 400, 1.0625rem, 1.5): step text and answers. Long-form paragraphs are 1.125rem and stop at 38em.
- **Note** (Besley 400, 1rem, Soft Ink): the line under a name, chart notes, footer text.
- **UI** (Libre Franklin 600 to 900, 0.9375rem to 1.25rem): nav links (600), checkbox labels (600), buttons (900).
- **Label** (900, 0.875rem, 0.06em, uppercase): the title of a box or footer column, and the calculator's question.
- **Column head** (800, 0.75rem, 0.05em, uppercase): chart column heads and the pick flag (900, 0.08em).
- **Figure** (900, clamp(1.7rem, 3.2vw, 2.6rem), -0.03em): the calculator result and other large numbers. Step numerals use the same weight at clamp(2.2rem, 4.2vw, 3.4rem).

### Named Rules
**The Two Voices Rule.** Sans states (names, headlines, labels, numbers, buttons). Serif explains (decks, notes, answers). A sentence of explanation is never set in the sans, and a name is never set in the serif.

**The 900 Rule.** Headlines and names are weight 900 with negative tracking. Uppercase is kept for small labels only, with positive tracking; a headline is never uppercase.

## Layout

Bands run the full width of the window with no maximum width. A single fluid gutter (`spacing.gutter`) sets the left and right inset of everything, including the first and last cells of the chart, so the chart's rules reach both edges while its text lines up with the headline above.

A band has generous top padding and a shorter bottom (`spacing.band-top`, `spacing.band-bottom`) and ends in a 1px ink rule. Yellow fields end in a 6px ink rule; the footer opens with a 6px yellow rule. Inside a band, a list starts with a 3px rule and each item ends with a 1px rule, with about 1rem above and below.

Two-column bands put the main matter in a flexible left column and a narrow fixed-range column on the right (17 to 25rem on the cover, 16 to 22rem for steps, 16 to 23rem for inner pages). The FAQ flows into two text columns of at least 26rem. Reading text is capped by measure (34 to 46em), not by a container.

Responsive behavior, as built:
- At 900px and below, every two and three-column grid becomes one column, the sticky ratings sidebar goes static, and contract rows stack with the copy button under the address.
- At 820px and below, the chart stops being a table. Each place becomes a block: name across the top, the six ratings in a two-column grid with the column head written beside each disc (discs drop to 22px), and a full-width button. A solid "our pick" button appears in the cover, since the first row is no longer in the first screen.

## Elevation & Depth

Flat. There are no drop shadows, no blur and no layering. Depth is ground color and rule weight only: yellow over paper over ink, and 1px, 3px or 6px ink lines. The single `box-shadow` in the build is an inset ring on the checkbox that leaves a paper gap around the red tick; it is a drawing device, not elevation.

### Named Rules
**The Rule Weight Rule.** Importance is shown by the thickness of a line. 1px separates rows, 3px opens a list or frames a box or button, 6px closes a color field.

## Shapes

Every corner is square (`rounded.none`). Boxes and buttons are drawn with a 3px ink border, or a 3px white border on ink. The only round form is the rating disc: a 28px circle with a 3px ring, filled red for yes, left half filled for partly, empty for no. A full disc takes a red ring; half and empty discs keep an ink ring. The only tilted form is the pick flag, turned 1.5 degrees counterclockwise like a sticker on a cover.

## Components

### Buttons
Blunt and printed: a ruled rectangle with heavy type.
- **Shape:** square corners, 3px border.
- **Outline (default):** transparent ground, ink border and text, weight 900 at 1.0625rem, padding 0.7rem 1.1rem. Used on every chart row that is not the pick.
- **Solid:** ink ground, yellow text. One per view: the leading chart row, the steps band, an inner page head.
- **Sizes:** big (1.25rem, 0.95rem 1.5rem) for the main action of a band; small (0.9375rem, 0.5rem 0.8rem) for copy buttons.
- **Hover / Focus:** outline inverts to ink with yellow text; solid turns red with white text. Color changes take 0.18s. Focus is a 3px outline offset 3px, red on light grounds and yellow on ink.

### Ratings chart (signature)
A table, one place per row. The name cell holds the Title, with a Soft Ink serif note under it. Six narrow centered columns hold one disc each, and the last cell holds the row's button, right aligned. Column heads are tiny uppercase over a 3px rule; rows end in a 1px rule. The first row that fits is the lead: Pick Tint ground, a red flag above the name, and the solid button. Rows that do not fit move under a second 3px-ruled heading; their name and discs are dimmed and the note is replaced by the reason, in red.

When the reader ticks a box, rows slide from their old position to the new one (420ms, the system ease). Under reduced motion they simply change place.

### Rating disc
See Shapes. A legend of the three states, labelled Yes, Partly and No in the Label style, sits directly under the chart. Each disc carries its meaning as hidden text.

### Fit box (checkbox group)
A paper box with a 3px ink border on the yellow cover. An uppercase Label title, then one ruled row per checkbox.
- **Checkbox:** a 1.5rem square with a 3px ink border. Ticked, it is red with a 3px paper ring inside the border. Hovering an unticked box fills it with Pick Tint.

### Ratings sidebar
The same box language on inner pages: 3px border, uppercase Label title, 1px-ruled rows, each a disc beside a bold line and an optional serif note. It is sticky beside long-form text on wide screens. It also carries the page's table of contents on guide pages.

### Ruled lists
Wallets, other places, routes, contract addresses and plain lists all share one form: a 3px rule on top, then rows ending in 1px rules. A row has a heavy sans name on the left and a serif note on the right, or wraps under it when space is short. Contract rows add the address in monospace and a small copy button.

### Numbered steps
An ordered list in the same ruled form. The numeral is generated, set in weight 900 in its own left column, with a heavy sans heading and serif text beside it.

### Road test (spec table and calculator)
Lives on an ink band. The spec table has right-aligned heavy figures in two columns, the SPX6900 column in yellow, under a 3px white rule, with faint row lines. Beside it, a large white statement with the key figures in yellow.
- **Calculator:** a box with a 3px white border. An uppercase Label question, then a borderless input set as a large Figure in white on a 3px yellow underline. The underline turns white while the input has focus. Results are a small label over a heavy number; the main result is yellow.

### Navigation
- **Masthead:** an ink bar. The site name is uppercase, weight 900, with its last two words in yellow. Four links at weight 600 with no underline; hover draws a 2px yellow line under the link. Links wrap under the name on narrow screens; there is no menu button.
- **Breadcrumb:** a single bold underlined link above an inner page headline.
- **Footer:** ink, three columns (who made this, disclosure, page links), uppercase Label column titles, serif text in Soft Paper on Ink.

### Links
Inherit the text color, with a 2px underline. Hover turns the underline red on light grounds and yellow in the footer.

## Do's and Don'ts

### Do:
- **Do** give each compared thing one full-width ruled row, with its action at the right end.
- **Do** rate with the three-state disc and show the Yes, Partly, No legend wherever discs appear.
- **Do** change ground by band: yellow for a cover or the main instruction, paper for reference matter, ink for the live figures.
- **Do** keep one solid button per view and leave the rest outlined.
- **Do** set explanations in Besley and cap them between 34em and 46em.
- **Do** swap the focus outline to yellow on ink grounds and keep it at 3px with a 3px offset.
- **Do** respect reduced motion: rows change place without sliding.

### Don't:
- **Don't** put places in cards. A bordered box is for a tool or a key (the fit box, the ratings sidebar, the calculator), not for an item in a list.
- **Don't** round a corner. The disc is the only circle.
- **Don't** add drop shadows, gradients, glows or blur.
- **Don't** use red as a ground for a band, or for a headline.
- **Don't** add a second accent color, or tints beyond Pick Tint.
- **Don't** tilt anything except the pick flag.
- **Don't** animate on scroll or on load. The only movement is the chart re-sort, plus 0.18s color changes on buttons and checkboxes.
- **Don't** set a headline in uppercase or in the serif.
