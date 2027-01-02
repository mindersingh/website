# The design system of mindersingh.com

Minder made the 9-Letter Words page (`/nine-letter-words`) the model for the whole site on December 31, 2026. This file says what that look is and when to use each part. The look is shared code: change it once and every page changes with it.

In short: one grid of twelve columns, a title in the homepage's stroke letters over a hand-drawn pen line, black Georgia on pure white for everything after it, a lot of empty space, small italic captions, and a black bar. The work is the only thing with color.

## What is shared, and how to change it

| To change | Edit | It reaches |
| --- | --- | --- |
| The grid, type, sizes, colors, spacing, intro, captions, bottom bar | `src/styles/system.css` | Every page but the homepage and the two ocean pages |
| The top bar | `src/components/TopBar.astro` | The same pages |
| The list of pages in the menu | `src/menu/pages.json` | Every menu, and the links in the homepage's drawing |
| How the menu's drawer looks and moves | `src/menu/drawer.css`, `src/menu/drawer.js` | Every menu |
| The copyright line | `src/components/Rights.astro` | The same pages. The ocean archive has its own copy of the text |
| The title page's markup, the pen line | `src/components/TitlePage.astro`, `PenLine.astro` | The pages that use them |
| The homepage's letters, as used elsewhere | `src/components/letters.ts` | Bar, menu, copyright line |
| The same letters as a font, for titles | `tools/letters-font.py`, which reads `letters.ts` and writes `public/letters/` | Every title that isn't drawn |

`src/layouts/Page.astro` puts all of that around a page. `system.css` sits in a CSS layer, so anything a page writes in its own `<style>` wins over it. That is where a page keeps its exceptions, and they are listed under "Where a page differs".

So, to change the look everywhere: edit the shared file, push to a branch, and look at every page in the table at the end of this file at 390 and 1440 pixels wide. A page's own exception can hide a shared change: if one page doesn't follow, look in its `<style>`. Then write the new value in this file too. `main` goes live, so it waits for Minder's yes.

## Start a new page

```astro
---
import Page from '../layouts/Page.astro';
import TitlePage from '../components/TitlePage.astro';
---

<Page title="Page name" description="One sentence for search results and shared links.">
  <TitlePage title="Page name" to="first">
    <p>Two to four short sentences in the first person.</p>
    <p class="signed"><b>— Minder Singh</b><br />Brooklyn, New York<br />December 2026</p>
  </TitlePage>

  <figure id="first">
    <img src="/page-name/first.webp" width="1600" height="1600" alt="What it shows" />
    <hr />
    <figcaption><a href="#first">Its name</a></figcaption>
  </figure>

  <p class="end"><a href="#top">Back to the top</a></p>
</Page>
```

Then:

1. Add the page to the menu: one line in `src/menu/pages.json`, in alphabetical order. That also puts its link in the homepage's drawing, by itself: every page in the menu is always linked there too (Minder's rule, December 31, 2026). Add the same line to `var PAGES` in `public/index.html`, the copy the drawing uses in its first moment and when the menu's file doesn't load. The build warns when the two differ.
2. Give it a share picture, 1200 by 630: `image={{ url, alt }}` on `<Page>`.
3. Look at it 320, 390 and 1440 pixels wide, in light and in dark.

`<Page>` brings the type, the colors, the bar, the menu and the copyright line. The build stops if a page has no bar, no copyright line, or an intro note that isn't signed with just the month and year (`design-check.mjs`).

Always sign the intro note with Minder's name, location, and the month and year, as above, never the day. It is the month the page goes up.

For a page of words, like a blog post, start from `src/layouts/BaseLayout.astro` instead: `title`, `note` (the words under the title) and the text inside.

## Color

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#fff` | `#131316` | The ground. Pure white, so the paper of a drawing never shows an edge |
| `--text` | `#1a1a1a` | `#ececec` | Titles, the pen line, the arrow, text to read |
| `--note` | `#000` | `#fff` | Small words: the note, captions, the thin line |
| `--text-muted` | `#6b6b6b` | `#9a9aa2` | What can be passed over: dates, counts, "Back to the top" |

The bar at the top is white on black, and the copyright line and the bar at the bottom are black on white, in light and in dark. There is no accent color. A link in text has a line under it.

## Type

Two kinds of lettering, and nothing else.

**Georgia**, regular and italic (`--serif`), for everything but the title and the bars. Android has no Georgia, so Gelasio, which has the same widths, takes its place there. Never bold: a name in the signature gets a 0.2px stroke instead. Sentence case.

One small size for all text to read, and four sizes for everything else. Each of the four is the one before it times 4/3, counted from 18px. They are set once, at the top of `system.css`.

| Part | Size | Line | Notes |
| --- | --- | --- | --- |
| Title of a page | Stroke letters, capitals 18px tall (`--letters-title`) | 28px | About as wide as Georgia at 32px. The same on a phone and on a computer, a little smaller only on a phone under 385px wide, so fifteen letters fit on a line |
| Heading inside a page, name in a list | 24px (`--size-3`) | 32px | One step under the title, like the years and Taal Series on the Kathak page |
| Name in the bottom bar, name of an album, smaller heading in text | 18px (`--size-2`) | 24px, 32px for the heading | The heading is in italics |
| Every small word that isn't text to read: caption, date, count, "Back to the top" | 13.5px (`--size-1`) | 16px | A caption is italic, centered under the piece and 48px tall, so a finger can hit it |
| Text to read: the intro note and the body copy of every page | 11px (`--body`) | 1.2 (`--body-line`) | Flush left, `.75em` between paragraphs (`--body-gap`) |
| Signature, under the note | 10px (`.625rem`) | 1.3 | Always there, always flush left. Name, place, month and year, a line each |

**Titles and headings** (Minder's rule, December 31, 2026). Every title set in type has one size, on every page and every screen: it was 32px in Georgia and is as wide in the stroke letters. A heading inside a page is 24px. A title that is a drawing, as on Monuments to Mediocrity and Nobody Two-Times Rodrigo, keeps its own size.

**Body copy** (Minder's rule, December 31, 2026). All text to read is one size on every page, that of the intro note, on a phone and on a computer alike. It is set once, as `--body`, `--body-line` and `--body-gap` at the top of `system.css`, and the page's `<body>` has it already. A page doesn't give its text a size of its own; where a page's own rule needs it, it uses those three names, never a number. Titles, headings, names, captions, dates, labels, the bars and the menu aren't body copy.

**The intro note** (Minder's rule, December 31, 2026). On every page it has the size of the body copy, in Georgia, and it is always flush left with a ragged right edge, on the same left edge as the title and the pen line. Never set it with both edges straight, centered or hyphenated, and never enlarge it. `.note` in `system.css` does this by itself: a page doesn't set its note's size or alignment.

**Always sign it** (Minder's rule, December 31, 2026). Every intro note ends with Minder's name, location, and the month and year, as `<p class="signed">`: — Minder Singh / Brooklyn, New York / December 2026, a line each. Never the day. The build stops if a page has a note and no signature, or a signature with a day in it (`design-check.mjs`). The line under a blog post's title is only its date, so it has none. The one-line notes on Projects and Blog, two pages outside the menu, aren't signed yet.

**The homepage's stroke letters** (`src/components/letters.ts`): capitals of 1px lines, 7px tall in the bar, 10.5px (phone) or 12px in the menu, 9px in the copyright line.

**Titles are in the stroke letters too** (Minder's rule, January 1, 2027), on every page but Monuments to Mediocrity and Nobody Two-Times Rodrigo, whose titles are drawn (`class="intro drawn"`). Only the title: the note and its signature stay in Georgia (Minder's choice, the same day). There the letters are a font, `Letters`, so the title is real text: it wraps, and can be selected, searched and read aloud. Write it in normal sentence case: the font shows capitals. Its lines are 1px thick at the title's size, so don't use it at another. It has A to Z, 0 to 9 and the usual signs; a letter with an accent falls back to Georgia, so add it in `tools/letters-font.py` first. Never use it for headings, notes, captions or body copy.

## Space and widths

**The grid** (Minder's rule, January 1, 2027, from the New York Kathak Festival page). Every page but the homepage and the two ocean pages stands on the same twelve columns: 68px wide with 24px between them, 1080px in all. On a phone (up to 700px) the twelve are narrow, with 12px between them. The margins are 24px on every screen.

| What | Computer | 701 to 1000px | Phone | Name |
| --- | --- | --- | --- | --- |
| Title, pen line and note of an intro, a page of text | 4 to 9 (528px) | 3 to 10 | 3 to 10 | `--intro` |
| A single piece | 3 to 10 (712px) | 2 to 11 | 1 to 12 | `--piece` |
| A photograph, a row of pieces | 1 to 12 | 1 to 12 | 1 to 12 | `100%` |
| Two things side by side | 1 to 6 and 7 to 12 | one under the other | one under the other | |

`<TitlePage>`, `<figure>`s directly in the page and `.text` are on it by themselves. Anything else gets a width from the names above, or from `--col`: four columns are `calc(var(--col) * 4 - var(--gap))`, inside something as wide as the twelve. A page with no `max-width` on its `main` gives its parts `width: min(100% - 3rem, var(--grid))` first. A piece may be narrower than its columns to fit the height of the screen; then it stands in the middle of them.

- Gaps and heights are multiples of 8px, or of 4px where 8 is too much. Whatever a finger hits is 48px tall (`--bar-tall`).
- Between two pieces: 96px, and 88px on a phone. Space alone separates them: no boxes, cards, shadows, rounded corners or tinted grounds.
- From a piece to its thin line: 12px, less any white already in the picture. From the line to the caption's 48px: 8px.
- Before "Back to the top": 80px.
- A piece is never taller than the screen above the bottom bar, so one whole piece shows at a time.

## The parts

**Title page** (`TitlePage.astro`). One full screen: the title, the pen line 16px under it, the note 14px under that, and a drawn arrow in the middle of the space that is left. Nothing of the first piece shows. Title, line and note stand on the same columns of the grid. On a page of text it doesn't fill the screen and has no arrow, and neither does one with `brief`, as on Music: 112px above it and 56px under it, 88px and 40px on a phone. A drawn title starts on the same left edge.

**Pen line** (`PenLine.astro`). Drawn by hand, 1.5px, as wide as the words. It goes under the title.

**Thin line** (`<hr>`). The thinnest the screen can draw, 66% as wide as the piece, centered. It goes between a piece and its caption.

**Caption** (`<figcaption>`). The piece's name in small italics, centered, and a link to the piece. No numbers.

**Top bar** (`TopBar.astro`, in every page).
- Left: MINDER SINGH, the link to the homepage. Right: THE PAGE'S NAME < MENU and an arrow down, the way the menu comes. Only MENU has a line under it.
- White on black, 48px tall, with a white hairline at its foot. A name of up to 25 letters fits on the narrowest phone.
- On a page of work it comes in on scrolling up and stays behind on scrolling down. On a page of text it is there from the start. It types itself in the first time only.
- A page that moves by itself (arrows, a picker) first runs `dispatchEvent(new Event('topbar:jump'))`, so the bar keeps out of the way.

**Menu** (`src/menu`, one for the whole site).
- One list of pages, in alphabetical order, numbers first, and one drawer. It opens from the top down, out from under the bar, on every page, the homepage included. There is no Home in it: MINDER SINGH in the bar is the link to the homepage.
- Black, in the homepage's letters, rows 48px tall with white hairlines between them. From 700px wide the rows stand in three columns. It slides for 0.42 seconds.
- MENU and its arrow down read CLOSE and an arrow up while it is open. It closes on CLOSE, a tap on the page, a swipe back to its edge, or Escape. The page behind it holds still.
- A page made with `<Page>` has it already. A plain HTML page, like the homepage, loads it with `<script src="/site-menu.js"></script>` and calls `siteMenu({ host, button, from: 'top', edge: '26px' })`. The settings are explained at the top of `src/menu/drawer.js`.

**Bottom bar** (`.pager`). For a series of more than about 20 pieces: back, sort, the name and count (a picker), shuffle, next. White with black marks, 48px tall, and away while the title page shows. After a shuffle or a sort the page starts with the first piece at the top of the screen, and the title page's arrow never shows above it (Minder's rule, January 1, 2027). Copy its markup and script from `src/pages/nine-letter-words.astro`.

**Copyright line** (`Rights.astro`, in every page). The last thing on the page, black on white.

**Motion.** Things slide or type in; nothing fades, bounces or grows. Videos play in place, muted, while at least half in view, and a tap pauses them. With "reduce motion" on, nothing moves by itself.

## Where a page differs

These are Minder's own choices, or older than this file. Don't "fix" them without asking, and don't copy them to a new page.

- **Homepage** (`public/index.html`): the full-screen drawing. Its bar at the top is 26px tall, as its status line at the bottom is, and reads MINDER SINGH at the left, no link there, and MENU at the right. The page's name, MINDER SINGH / DESIGN / ART / ETC., is only in its code, for the browser tab and shared links, and on its share picture, `public/share.png`, never on the screen (Minder's words, January 1, 2027). The bar is always there. Every page in the menu has its link in the drawing, in the headings of the panels, like NR4 PUNCH / WORLD LEADERS: white, the linked words underlined, the page's name as in the menu. The links come from the menu's list.
- **World Leaders**: the country's name stands large above the drawing with the date under it; the leader's name, photo and story go below, with a drawer for the country. The years are on a second line of the title. On a phone the names and the stories have all twelve columns, because they need them. The country's name, and the leader's name, office and dates, have sizes of their own. The story under a drawing, the facts in the drawer and the sources at the end are body copy.
- **Monuments to Mediocrity**: the title is a drawing, as wide as the intro, and each comic has its number above it.
- **At the Wharf**: no note, arrow, captions or bottom bar, and page 1 shows on the first screen.
- **Music**: each album stands on a full-width field of color taken from its own cover, with its name and year in a second color from the cover (both are listed in `music.astro`, at least 4.5:1). Each color holds past the name and the year, then fades into a second strong color, from the cover where it has one, never black (Minder's rule, January 1, 2027), and the next album's color starts with a clean edge. The fades are pictures (`public/music/fades/`), because a CSS gradient shows bands. The links at the end stand on the color the last album fades into. The fields are the same in light and in dark. Covers and players have 4px corners, the year is beside the name, and on a computer the player stands beside the cover. On a computer the cover has columns 1 to 6 and the player 7 to 12. The title and note stand above the first cover instead of filling the screen.
- **New York Kathak Festival**: a case study by year. Each year opens with a full-width band in that year's own brand color, with the logo and the year. The color fades smoothly into the black under it, with the year's words in the fade, and the year's first pieces stand on black; 2022 fades into its purple, and 2023 from black into its own dark purple (Minder's rule, December 31, 2026). Bold color stands only there and in the strip of logos under the note. Everything else is on white or on black, the same in light and in dark, but for the Bloom pieces, which stand on dark purple, and 2023, which stands on a dark purple of its own (Minder's rule, December 31, 2026). The title takes two lines. The years in the bands are 24px, one step under it, the same as the headings below them; the band makes the year stand first. The title and the note stand above the strip instead of filling the screen, and a thick black bar with the strip's name stands between it and 2019. The Taal Series and Homestages open on charcoal that fades to black behind their first pieces. After the years, Original Festival Music/Themes, the album covers, goes from black to charcoal and stands on charcoal to its end (Minder's rule, January 1, 2027). Pieces show up to four pictures side by side, up to 1080px wide, and every picture, video and player has 4px corners (Minder's rule, December 31, 2026). There is no thin line under a piece, and its name stands 8px below it (Minder's rule, December 31, 2026), in grey on the dark grounds and black on white. The space down the page has one scale of twelves, measured from the ink of the letters: 12px from a picture to its name, 24px from a heading to its words, 48px from one thing to the next, 72px over a heading, and 36px to the edge of a ground, 24px on a phone (Minder's rule, January 1, 2027: harmonious, like a Swiss grid). The years' and the sections' words stand in two columns, 1 to 6 and 7 to 12, on every screen, flush left with no added hyphens; the right one ends level with the left one or a line sooner (Minder's rule, January 1, 2027). A section's heading stands over its words. All pictures load ahead of the scroll, with no blur and no fade (Minder's rule, January 1, 2027). The Bloom flower and flyers are moving pictures, not videos, so they loop in every browser. The Taal Series videos loop without sound until a press on "Sound on" under each, as on 9-Letter Words. The Homestages teasers play with their music, so they wait for a press and show the browser's controls.
- **Photography**: white words on a dark, warm charcoal, `#2b2724`, that the page reaches slowly: it is black from the top to the end of the third photograph, then fades over the next nine, with no step to see (Minder, January 1, 2027), the same in light and in dark (Minder's choice, December 31, 2026, like all of this). Photographs have all twelve columns and stand close together, 40px apart and 32px on a phone, with no thin line. They have 4px rounded corners and no matte. Each grows a little as it comes up from the bottom of the screen, from 84% of its size to whole in the middle, and shrinks back to 84% as it leaves at the top, subtle and smooth. On the way in it also starts at 85% opacity, and the picture behind the frame starts at 120% of its real size, cropped, and shrinks while the frame opens (a dolly zoom), so it is whole and clear by the middle; nothing is faded or cropped on the way out; with reduced motion they stay whole (January 1, 2027). The place under each is 10px and barely there on purpose, in a see-through warm gray, `rgb(168 159 148 / .37)` (1.9:1 on the black, in the fade and on the charcoal): Minder hardly wants to see it (January 1, 2027), and the bar at the bottom says the same place in full contrast. It sits 6px below the photograph, centered on it. The bars and the copyright line are as everywhere.
- **Depth of Field**: the photographs of the Photography page again, each cut into three layers that drift apart and together as the page scrolls, after the film The Kid Stays in the Picture (Minder, January 1, 2027). The near layer slides one way and comes closer, the back one slides the other way, the middle one hardly moves; what stood behind a cutout is filled in. Minder called the strength "about right": it is `DEPTH` in the page's script. Each layer shows a little larger than the frame, so about 3% of a photograph is out of sight at each edge. Photographs with little depth move half as far (`gentle` in `src/data/depth-of-field.json`). With reduced motion the layers lie still and make the photograph as it was. The black top, the charcoal, the corners, the places under the photographs and the bar are those of Photography, and so are the exceptions above.
- **Ocean archive** and **3D ocean terrain**: full-screen works with no bar, menu or title page. Minder took them out of the menu on December 31, 2026. The pages stay.

## The pages

| Page | File | Shared look |
| --- | --- | --- |
| Homepage | `public/index.html` | The menu only, through `/site-menu.js`, which also brings the pages its drawing links to |
| 9-Letter Words | `src/pages/nine-letter-words.astro` | Yes, the model |
| World Leaders | `src/pages/world-leaders.astro` | Yes, with exceptions |
| Monuments to Mediocrity | `src/pages/monuments-to-mediocrity.astro` | Yes, with exceptions |
| At the Wharf | `src/pages/at-the-wharf.astro` | Yes, with exceptions |
| Music | `src/pages/music.astro` | Yes, with exceptions |
| New York Kathak Festival | `src/pages/new-york-kathak-festival.astro` | Yes, with exceptions |
| Photography | `src/pages/photography.astro` | Yes, with exceptions |
| Depth of Field | `src/pages/depth-of-field.astro` | Yes, with exceptions. Not in the menu yet |
| Projects, About, Blog, 404 | `src/pages/`, through `src/layouts/BaseLayout.astro` | Yes. Not in the menu |
| Ocean archive, 3D ocean terrain | `src/pages/ocean-archive.astro`, `public/ocean.html` | No |
