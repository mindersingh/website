# The design system of mindersingh.com

Minder made the 9-Letter Words page (`/nine-letter-words`) the model for the whole site on December 31, 2026. This file says what that look is and when to use each part. The values are in `src/styles/system.css`, and the 9-Letter Words page itself runs on that file.

In short: black Georgia on pure white, one column, one title page, a hand-drawn pen line, a lot of empty space, small italic captions, and a black bar with the homepage's stroke letters. The work is the only thing with color.

## Start a new page

```astro
---
import Page from '../layouts/Page.astro';
import TitlePage from '../components/TitlePage.astro';
---

<Page title="Page name" description="One sentence for search results and shared links.">
  <TitlePage title="Page name" to="first">
    <p>Two to four short sentences in the first person.</p>
    <p class="signed"><b>— Minder Singh</b><br />Brooklyn, New York<br />December 31, 2026</p>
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

1. Add the page to the menu: one line in `ALL`, in `public/index.html`. That puts it in the menu of the homepage and of every other page.
2. Give it a share picture, 1200 by 630: `image={{ url, alt }}` on `<Page>`.
3. Look at it 320, 390 and 1440 pixels wide, in light and in dark.

`<Page>` brings the type, the colors, the bar, the menu and the copyright line. The build stops if a page has no bar or no copyright line (`design-check.mjs`).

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

**Georgia**, regular and italic (`--serif`). Android has no Georgia, so Gelasio, which has the same widths, takes its place there. Never bold: a name in the signature gets a 0.2px stroke instead. Sentence case.

| Part | Size | Line | Notes |
| --- | --- | --- | --- |
| Title | 10.4% of the words' width: 30px on a phone, 54px on a computer | 0.7 | Regular, on one line |
| Name in a list, heading in text | 24px (`1.5rem`) | 1.2 | Text pages only |
| Text to read | 18px, 17px on a phone | 1.65 | |
| Name in the bottom bar | 16px | 1.25 | The count under it is 12px |
| "Back to the top" | 14.4px (`.9rem`) | 1.65 | Centered, muted |
| Caption, date | 13px (`.8125rem`) | 44px tall, so a finger can hit it | Italic, centered under the piece |
| Note on the title page | 11px (`.6875rem`) | 1.2 | Flush left, `.75em` between paragraphs |
| Signature | 10px (`.625rem`) | 1.3 | Name, place, date, a line each |

**The homepage's stroke letters** (`src/components/letters.ts`): capitals of 1px lines, 7px tall in the bar, 10.5px (phone) or 12px in the menu, 9px in the copyright line. They are only for the bar, the menu and the copyright line, never for a title or text.

## Space and widths

- One column, 724px at most (`--column`). Its margins are 24px, and 16px on a phone (up to 600px wide).
- Words and the pen line: 520px at most (`--words`), 40px in from the column on each side on a title page.
- Between two pieces: 98px, and 86px on a phone. Space alone separates them: no boxes, cards, shadows, rounded corners or tinted grounds.
- From a piece to its thin line: 12px, less any white already in the picture. From the line to the caption's 44px: 8px.
- Before "Back to the top": 80px.
- A piece is never taller than the screen above the bottom bar, so one whole piece shows at a time.

## The parts

**Title page** (`TitlePage.astro`). One full screen: the title, the pen line 18px under it, the note 14px under that, and a drawn arrow in the middle of the space that is left. Nothing of the first piece shows. Title, line and note start on the same left edge. On a page of text it doesn't fill the screen and has no arrow.

**Pen line** (`PenLine.astro`). Drawn by hand, 1.5px, as wide as the words. It goes under the title.

**Thin line** (`<hr>`). The thinnest the screen can draw, 66% as wide as the piece, centered. It goes between a piece and its caption.

**Caption** (`<figcaption>`). The piece's name in small italics, centered, and a link to the piece. No numbers.

**Top bar and menu** (`TopBar.astro`, in every page).
- Left: MINDER SINGH, the link to the homepage. Right: THE PAGE'S NAME < MENU. Only MENU has a line under it.
- White on black, 44px tall, with a white hairline at its foot. A name of up to 27 letters fits on the narrowest phone.
- On a page of work it comes in on scrolling up and stays behind on scrolling down. On a page of text it is there from the start. It types itself in the first time only.
- MENU opens the homepage's menu from the top down, over 0.42 seconds, and reads CLOSE while it is open. Rows are 44px tall with hairlines between them; from 700px wide they stand in three columns.
- It closes on CLOSE, a tap on the page, a swipe up, or Escape. The page behind it holds still.
- A page that moves by itself (arrows, a picker) first runs `dispatchEvent(new Event('topbar:jump'))`, so the bar keeps out of the way.

**Bottom bar** (`.pager`). For a series of more than about 20 pieces: back, sort, the name and count (a picker), shuffle, next. White with black marks, 52px tall, and away while the title page shows. Copy its markup and script from `src/pages/nine-letter-words.astro`.

**Copyright line** (`Rights.astro`, in every page). The last thing on the page, black on white.

**Motion.** Things slide or type in; nothing fades, bounces or grows. Videos play in place, muted, while at least half in view, and a tap pauses them. With "reduce motion" on, nothing moves by itself.

## Where a page differs

These are Minder's own choices, or older than this file. Don't "fix" them without asking, and don't copy them to a new page.

- **Homepage** (`public/index.html`): the full-screen drawing. Its menu comes up from the bottom.
- **World Leaders**: the country's name stands large above the drawing with the date under it; the leader's name, photo and story go below, with a drawer for the country. The years are on a second line of the title.
- **Monuments to Mediocrity**: the title is a drawing, the note is set with both edges straight, and each comic has its number above it.
- **At the Wharf**: no note, arrow, captions or bottom bar, and page 1 shows on the first screen.
- **Music**: the title and note stand above the first cover instead of filling the screen, covers and players have rounded corners, a pen line stands between two albums, and the year is beside the name.
- **Ocean archive** and **3D ocean terrain**: full-screen works with no bar, menu or title page.
- World Leaders, Monuments, At the Wharf and Music keep their own copy of the shared styles. The bar, menu and copyright line are the shared ones.
