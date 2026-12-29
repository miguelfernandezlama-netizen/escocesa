---
name: Peña Bética Escocesa
description: A clean, calm supporters' club site whose decoration is made of scarves, tartan and paper.
colors:
  ink: "#0f1b3d"
  soft: "#4b5672"
  line: "#d9dfeb"
  mist: "#f3f6fb"
  green: "#00793a"
  green-dark: "#005f2d"
  blue: "#0060b3"
  purple: "#692c90"
  white: "#ffffff"
  crest-navy: "#001a4b"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(48px, 6.2vw, 88px)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 72"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(32px, 3.2vw, 44px)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 72"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "23px"
    fontWeight: 700
    lineHeight: 1.2
    fontVariation: "'wdth' 72"
  match:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "21px"
    fontWeight: 650
    fontVariation: "'wdth' 78"
  lead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.5
    fontVariation: "'wdth' 92"
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "17.5px"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'wdth' 92"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.1
    fontVariation: "'wdth' 92"
rounded:
  print: "3px"
  leaf: "4px"
  panel: "10px"
  pill: "99px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "0"
    padding: "0 35px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.green-dark}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "3px"
    padding: "0 34px"
    height: "50px"
  button-secondary-hover:
    backgroundColor: "#eef7f1"
  match-panel:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "34px"
  motto-label:
    backgroundColor: "{colors.purple}"
    textColor: "{colors.white}"
    rounded: "2px"
    padding: "13px 30px 14px"
---

# Design System: Peña Bética Escocesa

## Overview

**Creative North Star: "The Supporters' Scarf"**

The page is white, precise and calm. Everything decorative is something a supporter could hold: a knitted scarf, a woven tartan, a sewn label, a wall calendar, a photo pegged to a cord. Betis and Scotland share the same cloth.

Each object does a job. A scarf carries the title, faces two teams against each other, measures points in the table or marks the current page. Where there is no job, the page stays plain.

**Key Characteristics:**

- Knitted and woven textures on a white, orderly page.
- One type family, condensed and heavy for football, slightly narrow for reading.
- Green leads, blue answers, purple is kept for the peña's own accents.
- Dry humour in the words, never in clumsy drawings.
- Spanish and English get the same finish.

## Colors

Betis green and Scotland blue on white, with navy text and a touch of the purple found in the tartan.

### Primary

- **Betis green** (`green`): primary action, Real Betis, active tab, menu scarf and photo band. `green-dark` is its hover and pressed tone.

### Secondary

- **Scotland blue** (`blue`): text links, the second headline scarf and Scottish dates.

### Tertiary

- **Tartan purple** (`purple`): the motto label and focus rings.

### Neutral

- **Navy ink** (`ink`): text and footer.
- **Soft slate** (`soft`): secondary text.
- **Mist** (`mist`): seasonal banner, table and "Tal día como hoy" section, matches list, match details.
- **Hairline** (`line`): dividers. On mist sections it deepens to `#cbd5e5`.
- **Crest navy** (`crest-navy`): only the place text beside the crest, to match its ink.

### Named Rules

**The Two Homes Rule.** Green means Betis and blue means Scotland. Do not swap them for decoration. Text links are also blue, and match scarves use each club's own colours.

**The Mist Rule.** The table and "Tal día como hoy" section keeps the grey of the Christmas banner, so it separates from the white introduction.

## Typography

**All roles:** Archivo, self-hosted as one variable file (`docs/assets/archivo.woff2`), with Helvetica Neue and Arial as fallbacks.

Condensed and heavy, Archivo stands in for Helvetica Neue Condensed, the typeface of Real Betis's identity before the 2022 rebrand, which needs a paid licence.

### Hierarchy

- **Display:** page titles. On the home page the title is knitted.
- **Headline:** section titles on the home page. Matches pages use a smaller step (25 to 30px, and 22px for months).
- **Title:** entries inside a section.
- **Match:** team names and kick-off times in the home page list. It drops to 19px on phones.
- **Lead:** opening paragraph, at most 50 characters wide.
- **Body:** reading text.
- **Label:** buttons. Menu items are larger: 21px at 78% width.

Large figures are part of the voice: the match time (up to 68px), the home calendar day (up to 112px) and the Betis points (42px on desktop).

### Named Rules

**The One Family Rule.** Change width and weight, never the typeface. The knitted lettering uses Archivo too.

**The Punchline Rule.** Weight marks the word that matters: "Peña **Bética** Escocesa", "No busques más **que no hay**", "**Edimburgo** desde 2010".

## Layout

- **Container:** 1200px, with 24px side margins (20px on phones).
- **Section spacing:** `clamp(56px, 7vw, 96px)` above and below.
- **Breakpoints:** columns stack at 940px; the phone layout starts at 560px. Between 941px and 1160px the menu tightens.
- **Home order:** introduction and next match with the following fixtures, table and "Tal día como hoy", photos, footer. This is the original site's order.
- **Lists:** thin dividers instead of repeated cards.

On phones "Inicio" leaves the menu, because the brand already links home, and buttons in the introduction and match panels take the full width.

## Elevation & Depth

Page surfaces are flat. Only objects cast shadows, as if resting on the page.

### Shadow Vocabulary

- **Panel** (`0 14px 34px #0a163b4d`): next match panel over the tartan.
- **Scarf** (`drop-shadow(0 5px 6px #0a163b38)`): headline scarves. Match and table scarves use smaller versions.
- **Label** (`0 7px 12px -4px #1c063080`): motto label.
- **Leaf** (`0 14px 26px -12px #0a163b52`): calendar.
- **Print** (`0 12px 20px -8px #002a14a6`): pegged photos.

**The Real Object Rule.** If it would not cast a shadow on a table, it does not get one here.

## Shapes

- Scarf buttons have square corners, sewn labels 3px and panels 10px.
- Paper and cloth are almost square (2 to 4px).
- Only the language switch and social links are fully round.
- Scarves end in fringe and the calendar in a torn edge. Slight tilts belong to hanging objects only: the motto label and the photos.

## Components

### Buttons

Buttons are made of the same things as the page. One primary per group.

- **Primary, a small scarf:** the table scarf (`lana-verde.png`) at 50px high, square corners, with a 15px fringe (`fleco-verde.png`) at each end. White label, 700 at 17px. On hover the fringes stretch outwards; when pressed they shrink. On the green band it becomes the white scarf (`lana-clara.png`, `fleco-claro.png`) with a dark green label.
- **Secondary, a sewn-on label:** white cloth, `#a9b3c9` outline, 3px corners, held by three green cross stitches (`puntada.svg`) at each end. Hover turns the outline green and tints the cloth `#eef7f1`.
- **Disabled:** mist cloth, `#5f6a85` text, faded stitches.

The label is always live text, never knitted into the image. Focus is a 3px purple ring with a 3px offset, white on green and navy.

### Navigation

- **Menu scarf:** a green scarf hangs over the header behind the current page, and unrolls behind any item on hover or focus. Items at rest are plain text.
- **Brand:** the signature at header size (see Signature). It never wraps.
- **Language switch:** a small mist pill, 34px high with 13px labels; the selected language is green with white text. Its touch area is 44px high.
- **Tabs:** upcoming matches and results, with a 3px green underline on the active one.

### Knitted headline

On the home page two scarves, Betis green and Scotland blue, run in from the left edge with the title worked stitch by stitch. The matches page has one green scarf over the tartan. There is one image per language, and the heading text stays available to screen readers.

### Crest and place

The crest stands above the scarves with "Edimburgo / desde 2010" beside it on two lines at 30px, black then regular weight. The last baseline sits on the crest's base rule.

### Motto label

"No busques más que no hay" is a purple woven label sewn to the lower edge of the blue scarf, tilted 1.3 degrees. It must not cover the lettering above. It swings once on load. Home introduction only, and always in Spanish.

### Next match panel

A white panel over the tartan. Two equal scarves in club colours enter from opposite edges and their fringes meet in the middle. Both names share one letter size.

### Fixture row

The whole row links to the match. An unconfirmed time says so in words.

- **Matches pages:** a small calendar leaf with weekday and day, the two teams on facing scarves (home team left, away team right, 560px at most), the TV channel, then time and matchday. On hover the scarves move closer. On phones the scarves go below the date and time.
- **Home page panel:** a plain text list, because the featured match already carries the scarves. Hover underlines the teams.

### Match page

The two scarves cross the whole screen over the tartan and meet in the middle. Names stay near the centre at a moderate size (430px per team at most) and plain knit carries each scarf to its edge. On phones they stack, each from its own edge. Below, a calendar leaf holds the date, a green kick-off time, TV channel, matchday and stadium, beside the venue and its actions.

### TV channel

A line-drawn television and the UK broadcaster's name in semibold. If only the broadcaster is known, the match page says the channel is to be confirmed. If nothing is announced, soft text says so. Never guess a channel.

### Club scarves

Every scarf has the same length and letter height; a long name is knitted slightly narrower. Colours are the club's own. White clubs get pale wool with coloured letters.

### Table scarves

Each team is a scarf whose length is its points, measured from zero against the highest total shown. Betis is green and taller; rivals are pale wool. Names are live text over a repeating knit tile.

### Tear-off calendar

"Tal día como hoy" is a white wall-calendar leaf with a tartan binding, a large day number and large years. Blue marks Scotland, green marks Betis.

### Pegged photos

Three instant prints hang from a cord on the green band and straighten on hover. The illustrations are placeholders for real photos.

### Tartan and snow

The tartan has three uses: the field behind scarves (next match, matches title, match page), a 10px ribbon under the header and above the footer, and calendar bindings. Snow is seasonal, limited to the tartan field, and visitors can turn it off.

### Signature

Crest, "Peña **Bética** Escocesa" and the purple motto label under the name. It opens and closes every page.

- **Header:** crest 56px (46px on phones), name 22px, motto 14.5px.
- **Footer:** crest up to 136px, name up to 54px, motto up to 25px. The crest sits on a white cloth patch with 3px corners, because its navy would disappear into the background. Never recolour the crest.
- The label keeps the tilt and stitching of the introduction, in proportion, but does not swing: only the introduction's label moves.

### Footer

Navy. The signature at closing size beside round social links, then three columns on hairlines. The first column is a single sentence about the peña, without a heading, because the signature already names it.

### Motion

Scarves slide in and the label swings once, both on `cubic-bezier(.16, 1, .3, 1)`. With reduced motion there is no snow, entrance or transition.

## Do's and Don'ts

### Do:

- **Do** keep the crest, tartan colours, motto and both languages.
- **Do** put the two teams of a featured match on facing scarves.
- **Do** keep the original site's content order on the home page.
- **Do** make both language versions of any knitted text.
- **Do** keep text contrast at 4.5:1 or higher.

### Don't:

- **Don't** use flags for the teams.
- **Don't** place text directly on the tartan.
- **Don't** use drawn people in place of real photos of the peña.
- **Don't** add a second typeface.
- **Don't** add a textile effect that has no job on the page.

## Tools

Pages and knitted images are generated: see `README.md`. Do not edit the HTML by hand.
