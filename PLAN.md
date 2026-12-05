# EQUANIMITY — Implementation Plan & Architecture

*A quieter mind. A stronger self.*

This document is the map for the whole build. It is written for a beginner: every
technical word is explained the first time it appears.

---

## 1. The big picture

EQUANIMITY is a **website** (pages people visit in a browser) made of two halves:

| Half | What it is | Tool we use | Plain-English meaning |
|---|---|---|---|
| Frontend | Everything the visitor sees and clicks | **React** + **Vite** + **TypeScript** | React builds pages from reusable "blocks" called *components*. Vite is the engine that runs the site on your computer while we build it. TypeScript is JavaScript with spell-check for code. |
| Styling | Colours, fonts, spacing | **Tailwind CSS** | A way to style things with short words like `text-gold` directly on each element. |
| Motion | Fades, parallax, transitions | **Framer Motion** | Gentle animations, used sparingly. |
| Icons | Small symbols | **Lucide React** | A free, open-source icon set. |
| Backend | Accounts and saved personal data | **Supabase** (Phase 9) | A hosted database (**PostgreSQL**) + login system. Free tier is enough to start; we will ask before anything paid. |
| Hosting | Putting the site on the internet | **Vercel** (Phase 11) | Free tier. Nothing goes public without your confirmation. |
| Version history | Saving every change safely | **Git + GitHub** | Git is not installed on this computer yet — we will set it up before Phase 2. |

---

## 2. Visual identity — "The Shadow Theatre"

Based on your reference images, the whole site is staged as a **shadow-puppet
theatre**: dark velvet curtains frame layered silhouettes against a pale,
moonlit, paper-textured sky. Each layer moves at a slightly different speed as you
scroll (*parallax*), like cut-outs on a real stage.

- **Palette:** black `#0b0b0c`, deep charcoal `#16161a`, warm ivory `#ece6d9`,
  muted grey `#8b877f`, antique gold `#b8975a`, subtle bronze `#8c6a43`.
- **Type:** *Cormorant Garamond* (classical serif headings & italic quotes),
  *Inter* (clean body text).
- **Texture:** a faint paper grain over everything, soft mist bands, no neon, no
  big rounded "app" cards.
- **The six stages** (scene environments, all original SVG artwork drawn in code —
  no copyrighted images):

| Stage | Meaning | Used for |
|---|---|---|
| The Academy | Knowledge | Learn, Library |
| The Mountain | Wisdom | Discover, Wisdom virtue |
| The Colosseum | Courage | Courage, Experiences |
| The Garden | Reflection | The Quiet Page (journal), My Mood |
| The Temple | Tranquillity | The Pause, Daily Wisdom |
| The Horizon | Growth | My Journey, closing message |

---

## 3. Site map (navigation)

```
Home  /
Discover  /discover                 virtues, philosophers, timeline, three disciplines, concepts
  /discover/virtues/:slug           Wisdom, Courage, Justice, Temperance
  /discover/philosophers/:slug      Zeno … Marcus Aurelius (+ Middle Stoa)
Learn  /learn                       learning paths
  /learn/:path/:lesson
My Mood  /mood   /mood/:slug        14 moods, each its own experience
Daily Wisdom  /wisdom               today's reflection, search, filters, favourites
Experiences  /experiences           Control, Memento Mori, Negative Visualisation, The Pause, Stoic Test, Debates
The Quiet Page  /journal            free writing first; guided reflections optional & separate
Library  /library                   articles + the Reading Room (public-domain classics)
My Journey  /journey                personal dashboard (needs an account)
Profile & Settings  /settings       theme, account, privacy, export
```

Visitors can read everything public **without an account**. An account is only
required to *save* personal things (journal sync, progress, favourites).

---

## 4. Content architecture

Content is **data, not pages**. Every piece of writing lives in a structured file
so you can add, edit or schedule content later without touching page layouts.

**Phases 1–8:** content lives in typed files in `src/content/` (e.g.
`moods.ts`, `philosophers.ts`). This lets us build quickly with no backend.

**Phase 9:** the same shapes move into Supabase tables, so you can manage content
from a dashboard:

| Table | Stores | Who can read |
|---|---|---|
| `philosophers` | biographies, teachings, works | everyone |
| `virtues` | the four cardinal virtues | everyone |
| `concepts` / `glossary` | Logos, Oikeiosis, Prohairesis… | everyone |
| `quotes` | verified ancient quotations **with source + translation** | everyone |
| `daily_wisdom` | original reflections (clearly labelled as *not* ancient quotes) | everyone |
| `daily_questions` | Today's Question + perspective | everyone |
| `moods`, `mood_content` | per-mood experiences | everyone |
| `learning_paths`, `lessons`, `quiz_questions` | courses | everyone |
| `exercises`, `scenarios`, `debates` | interactive practice | everyone |
| `articles`, `books` | Library | everyone |
| `journal_entries` | **private writing** | **only the owner** |
| `progress`, `favourites`, `collections`, `debate_answers` | personal data | **only the owner** |

Every content row has `status` (draft / published), `publish_on` (for scheduling)
and `provenance` (`ancient_quote`, `paraphrase`, `original_reflection`,
`needs_verification`) so the site can always show the reader *what kind of text
they are reading*.

### Quotation integrity rules
1. Ancient quotations are only shown with philosopher, work, section and the
   public-domain translation used (e.g. George Long, 1862).
2. Your 25 Daily Wisdom lines are shown as **"An Equanimity reflection"**, never
   attributed to a philosopher.
3. Anything not yet checked is flagged `needs_verification` and shown with a
   small "unverified" mark — or not shown at all.

---

## 5. Privacy design for The Quiet Page

- **Before an account exists:** entries are saved only in your own browser
  (`localStorage`) — they never leave your device.
- **With an account (Phase 9):** entries are stored in Supabase with
  **Row Level Security** (a database rule that says "a row can only be read by the
  user who wrote it"). Even the website's own code cannot read other people's
  entries.
- Journal text is never sent to AI, analytics or recommendations unless the user
  explicitly switches that on.
- The free page never forces a prompt, mood or title.

---

## 6. Folder structure

```
src/
  components/
    layout/      Navbar, Footer, PageShell, Curtain
    scenes/      Stage scenes (Academy, Mountain, Colosseum, Garden, Temple, Horizon), Moon, Mist
    ui/          Button, SectionHeading, Reveal (fade-in), QuoteBlock, Provenance badge
    home/        the ten homepage sections
  content/       all writing, as typed data
  pages/         one file per route
  lib/           helpers (today's wisdom picker, storage, theme)
  styles/        global CSS, fonts, paper texture
```

---

## 7. The eleven phases

| # | Phase | What "done" means |
|---|---|---|
| 1 | Visual identity, homepage, navigation, responsive | Theatre design system, 6 scenes, full homepage with all 10 sections, every nav link reaches a real page |
| 2 | Discover | Virtue pages, 13 philosopher profiles, Evolution of Stoicism timeline, Three Disciplines, Stoic Concepts |
| 3 | My Mood | 14 complete mood experiences (incl. Sad & Stressed, which need writing) |
| 4 | Daily Wisdom | verified quote library, search, filters, favourites, downloadable quote cards, Today's Question |
| 5 | Learn | 10 paths, lessons, quizzes, progress |
| 6 | The Quiet Page | free journal (rich text, autosave, search, calendar, timeline, export) + Morning / Evening / Control journals |
| 7 | Experiences | 50+ control scenarios, Memento Mori, Negative Visualisation, The Pause, Stoic Test, Debates |
| 8 | Library | articles + Reading Room (public-domain texts & reading guides) |
| 9 | Accounts & My Journey | Supabase auth, RLS, sync, dashboard, achievements |
| 10 | AI companion & extras | **asks for your approval first** — AI APIs cost money |
| 11 | Testing, optimisation, deploy | accessibility & performance checks, Vercel deploy **after your go-ahead** |

---

## 8. Content still needed from you (or to be researched)

| Needed | Status |
|---|---|
| Mood content for **Sad** and **Stressed** | Not in your pack — Phase 1 shows a clearly-marked draft |
| Bios for Cleanthes, Chrysippus, Panaetius, Posidonius, Hierocles, Cato | To research (Stanford / IEP) in Phase 2 |
| Verified ancient quotations (~100) | To compile from public-domain translations in Phase 4 |
| Articles (target 40) | Phase 8 |
| Scenarios (target 50–100) | You gave 5; the rest in Phase 7 |
