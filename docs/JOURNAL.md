# Work journal

Newest first. One entry per working session. What was decided, what changed,
what was measured, what is still open. Plan and phase status live in
`REBUILD-PLAN.md`; this file is the record of how we got there.

---

## 2026-10-17 — Scroll smoothing, and four ways it could have broken

The first thing Said said about the site was that the scrolling looked
horrible. Nothing before this entry touched it. This does.

Lenis, on the document, desktop only. +5.3 kB gzip.

### Why this is the biggest single change in feel

Smoothing does not add motion. It removes quantisation from motion that is
already there. A wheel notch moves the page in one hard jump of whatever the
OS decided a notch is worth, and every scroll-linked animation on the page
inherits that staircase, which is why the same `.scroll-rise` keyframes read
as cheap without it. All three reference sites run a smoothing layer.

### Why Lenis specifically

It drives the real document scroll offset every frame. It does not translate a
wrapper, which is what the library this site used to be built around did, and
which cost the site native scroll restoration, the mobile address-bar
retraction, `position: fixed` resolving against the viewport, and
`animation-timeline: view()` measuring against the viewport instead of a
container. All of that was dug out by hand last week. Because Lenis moves the
genuine offset, all of it keeps working — verified below, not assumed.

### Measured, in a visible tab, with rAF confirmed live

This matters because three findings last session were false positives from
measuring in a backgrounded tab where `document.hidden` is true and rAF never
fires. So every number here was taken with `document.hidden === false` and a
frame counter proving the callback actually ran.

Display is 120Hz. One 600px wheel event, 45 frames sampled:

```
deltas: 24 24 22 21 20 19 18 17 17 15 15 14 13 13 12 12 11 10 10 10 9 8 ...
                                                        ... 4 3 3 4 3 3
mean per-frame decay ratio: 0.958
```

A clean exponential ease-out. Without smoothing that same event is a single
600px jump. The 0.958 is per frame at 120Hz, which squares to 0.918 at 60Hz,
implying an effective lerp near 0.08 against the 0.1 configured — Lenis
normalises the coefficient by frame time, so the time constant is the same on
a 60Hz and a 120Hz display. That is the behaviour we want and it is worth
knowing the configured number is a time constant, not a per-frame fraction.

### The four things that could have broken, each checked

Lenis keeps its own idea of where the page is. Anything that moves the
document behind its back leaves that idea stale, and Lenis then eases back to
the position it still believes in. Four paths do that:

1. **Route change.** `ScrollToTop` called `window.scrollTo` directly, so a new
   route would have opened at the top and then slid itself back down to
   wherever the reader had been on the previous page. Routed through
   `scrollToTopInstant`. Measured: 1727 → 0, still 0 after 700ms.

2. **Modal scroll lock.** `scrollLockManager` clamps `<html>`, but a clamp
   does not stop a smoothing layer from easing toward a target against the
   clamped element. Now pauses and resumes it, ref-counted by depth rather
   than a boolean, because a modal can open over a modal. Measured with the
   header menu: opens at y=900 and gets `lenis-stopped` plus
   `overflow: hidden`; a 900px wheel while open moves the page by **0**;
   Escape restores to y=900 with no ease-back.

   The resume had to go *after* the position restore. Started before it, the
   smoothing layer reads the pre-restore offset as its target and slides the
   page somewhere the reader never was — the exact failure the scrollY
   bookkeeping exists to prevent.

3. **The story route.** It owns a snap scroller in a `100dvh` box with
   `overflow: hidden`, so the document does not scroll there at all.
   Instance is destroyed on entry and rebuilt on exit. Measured: `class="dark"`
   on /story, `class="dark lenis"` back on /dashboard.

4. **The scroll-driven CSS.** `.scroll-rise` runs on `animation-timeline:
   view()`. Measured on the live page: `ViewTimeline` present and driving,
   `CSS.supports('animation-timeline','view()')` true. Lenis moving real
   scroll is why this survives.

### Two bugs found while building it

**A doc comment closed itself.** `**/story.**` in a block comment contains
`*/`. Lint caught it as "Identifier expected" at a line that looked like
prose. Renamed the heading.

**`tsc --noEmit` is not the typecheck.** It passed clean on a wrong Lenis
option name; `tsc -b`, which the build runs, caught
`respectPrefersReducedMotion` should be `respectReducedMotion`. The root
config and the project references do not cover the same files. Use the build.

### One thing corrected rather than worked around

Lenis ships `.lenis.lenis-smooth iframe { pointer-events: none }`, so a
cursor crossing an iframe mid-scroll cannot hand the wheel to the frame. The
first read of this was that it permanently kills the YouTube player. Checked
the source before writing the workaround, and that was wrong: `lenis-smooth`
is applied only while `isScrolling === "smooth"`, so the window is the
duration of an in-flight scroll, not forever.

Still worth fixing — flick the wheel, go straight for play, get a dead click —
but the comment in index.css says what is actually true rather than the
dramatic version. The embed carries `data-lenis-prevent`, which is the part
that genuinely matters, and one rule hands the controls back.

### Still open

Only 8 elements on the site use `.scroll-rise`. The other 40 entry animations
are Framer `initial={{ opacity: 0 }}`, which fire once on mount and are then
finished — nothing tied to scroll position. That is the mechanical reason the
page still reads as a list rather than a place, and it is next.

---

## 2026-10-16 (later) — The type scale goes in, and the first thing it broke

Said picked pairing 03: Instrument Serif for display, Instrument Sans for
everything else. He added the warning that matters more than the pick itself:
"its not just about this design, its about making the whole webiste relaly
much better." So the font is the start of this entry, not the end of it.

### What shipped

Both faces are self hosted from npm rather than linked from a CDN. Four woff2
files, latin only, 73 kB total, hashed by the bundler and versioned in the
lockfile. A `<link>` to Google would have cost two extra connections before
the first glyph could even be requested, and the faces would land after first
paint.

The scale is eight steps, all in `@theme` so Tailwind compiles them into real
utilities. Every size step is a clamp solved across 20rem to 120rem, so the
page interpolates continuously instead of jumping at four breakpoints. The
formula, written down because it will be needed again: the vw coefficient is
`(max_px - min_px) / 16`, and the intercept is `min_px - (coefficient / 100)
* 320`. Display is 48 to 120px, which works out to
`clamp(3rem, 2.1rem + 4.5vw, 7.5rem)`. Measured at 1440: 98.4px, exactly as
predicted.

Tracking tightens as size grows. At 120px the default letter spacing reads as
gaps between letters rather than as a word.

Container is 72rem. That is 1152px, about 76 percent of a 1512px laptop, and
it is what steven.com runs: 1158 of 1512. Measured on our page after the
change: 1152 wide, 64px gutter, no horizontal overflow at 375 or at 1440.

### Headings are 400 everywhere now

Instrument Serif ships one weight. A `font-bold` left on a heading makes the
browser fake a bold by smearing the outline, which is the exact ugliness that
reads as a template with a font swapped in. `font-synthesis-weight: none`
refuses the fake, so the 58 bold and semibold utilities already sitting on
headings became inert rather than load bearing, and could be removed file by
file instead of in one sweep nobody could review. Italic synthesis stays on,
because both families ship a real italic.

Hierarchy now comes from size and from the space around a heading. Adding
weight on top of a size jump says the same thing twice.

### The bug this turn, and it is worth remembering

The `h1..h6` rule was written outside any cascade layer. Tailwind 4 emits
every utility inside `@layer utilities`, and **unlayered CSS beats layered CSS
outright regardless of specificity**. So a four line element selector was
silently overriding `font-sans` and `font-medium` on every heading in the app.

It was not visible by looking. It was visible by measuring: the section
eyebrows computed to Instrument Serif at weight 400 with `font-sans
font-medium` sitting right there in the class list, doing nothing. Wrapping
the rule in `@layer base` fixed it. After: Instrument Sans Variable, weight
500, 12px, 1.68px tracking.

The general lesson: a base style that is not in a layer is not a default, it
is an override.

### What came off the page

The four headline figures were in a bordered `<dl>` at `text-2xl sm:text-3xl`.
That is the house style of a fundraising deck. The recordings showed Adam
writing the same kind of figure at 16px as an arrow bullet inside a project
block, and steven.com carrying no figures at all. The numbers are unchanged;
the register is not. Body size, inline, arrow prefixed, no rules around them.
A number at 16px inside a sentence reads as a fact. The same number at 30px in
a bordered panel reads as an argument.

Four em dashes came out of visible copy, on About and Contact. The ones left
in the file are all in code comments.

`TYPOGRAPHY`, `RADIUS` and `MOTION` are gone from `tokens.ts`. All three had
zero call sites, and `TYPOGRAPHY` had drifted into specifying `font-bold`
headings, which now contradicts the real scale. A dead token that disagrees
with a live one is worse than no token.

### One container

Four page widths and three edge paddings existed depending on which file you
opened. That is the mechanical reason the old build read as too wide on a
phone and unmoored on a laptop: nothing lined up vertically between routes.
`Container` now defaults to `shell` and pads with `px-gutter`, a single fluid
`clamp(1.25rem, 5vw, 4rem)` instead of `px-4 sm:px-6 lg:px-8`. 20px of edge at
390, 64px at 1512, continuous in between.

### Verified, not assumed

All fifteen new utilities appear in the built CSS. `tsc --noEmit` clean,
eslint clean, build 363ms. Measured in the live page: hero 98.4px Instrument
Serif 400, lead 19.1px Instrument Sans, card title 24.2px serif, eyebrow 12px
sans 500, shell 1152px, no overflow at either width.

The debug overlay visible in the screenshots is `DebugHelper`, gated twice on
`import.meta.env.DEV`. It is not in the production bundle.

### Still open

The scrolling, which is the thing he actually complained about first. Nothing
in this entry touched it. Next.

---

## 2026-10-16 — Reference teardown: what the three sites actually do

Said rejected the first specimen page as basic and AI shaped, and named three
things to cut: numbers used to impress, too much writing, dashes. He asked for
scroll recordings rather than screenshots, because a still frame cannot show
what makes those sites feel expensive. He was right. The recordings changed the
conclusion.

Recordings in `~/Downloads`: `steven-scroll.gif`, `adam-scroll.gif`,
`jobsrunway-scroll.gif`. Captured frame by frame through the browser so each
pair shows the same section mid scroll and at rest.

**The move all three share is a pin, not a fade.** On jobsrunway the heading
"Participating startups" holds at the same y across four consecutive scroll
positions while the logo grid travels past it. On steven.com the count of
sticky and transformed elements is constant at every scroll offset, 23 sticky
and 42 transformed, which only happens if the transforms are scrubbed by scroll
position rather than fired once on entry. Adam runs a sticky left rail with a
rotated PROJECTS label and 01 through 04 counting up beside the work.

This is the opposite of what we have. Our 40 Framer `initial={{opacity: 0}}`
entries each fire once and are then finished. Nothing in our site is tied to
scroll position, so scrolling reveals content instead of moving it, which is
why it reads as a list rather than as a place.

**Numbers live at body size on all three.** Adam writes `64 startups` and
`1,700+ students` as 16px arrow bullets inside a project block. jobsrunway does
have a large stat row, and it is the weakest section on the page; it also
reveals left to right by scroll position rather than counting up. Steven has no
stats at all. Our habit of setting a figure at display size and surrounding it
with a label is the single clearest tell Said identified.

**Writing is short enough to count.** Steven: three paragraphs on the entire
page. Adam: nine, averaging 83 characters. jobsrunway: twelve, averaging 106.
Every Adam project uses the same rigid template, title, one subtitle line, a
pill link, one sentence, two arrow bullets, one italic closing line, and he
never breaks it.

**Per word scrubbing is real and it is cheap.** jobsrunway's statement line
resolves word by word as you scroll; in one frame `founders`, `creatives` and
`technologists` are at full ink while the connecting words are still grey. That
is one `background-clip: text` gradient driven by scroll offset, not forty
animated spans.

**Type.** Adam pairs Instrument Serif display with Geist body on warm near
black, every heading at weight 400. jobsrunway is Geist throughout on a clean
14 to 128px round scale. Steven runs display to 172.79px with only three
weights in the whole stylesheet. Two of three use Geist. All three use Lenis,
so the smooth scroll in phase 1g is table stakes rather than a nice to have.

`public/specimens.html` rewritten against this. The stat blocks and the
explanatory notes are gone, the display sizes went up, and Instrument Serif
with Geist was added as option 01 because it is Adam's actual pairing and it
was missing from the first four.

---

## 2026-10-16 (last) — Phase 1b-ii: the ground turns to paper

The values change. `:root` is warm paper with dark ink and a clay accent; the
dark set moves wholesale into `[data-theme="dark"]`, which `AppLayout` puts on
`<html>` for the intro and the story only. Those two routes are composed against
black and stepping into the dark and back out is the point, so they keep it.

`useLayoutEffect`, not `useEffect`. With a plain effect a direct load of /story
paints one frame of paper first, and a white flash in front of a cinematic
opening is exactly the kind of detail that reads as cheap.

**The scoped override is doing real work, and it is measurable.** On /story
`--color-line` resolves to `#ffffff` and `border-line/10` computes to
`oklab(0.999994 … / 0.1)` — Tailwind's `color-mix` rule re-reading the custom
property under the new scope. That is the whole reason 1b-i used plain `@theme`
with literal hex instead of `@theme inline`: one set of class names, two
grounds, no duplicated utilities.

**Three things had the dark ground hardcoded and could not have known.** Each
one was correct, just written in a colour that stopped being true:

- `HeaderBackdrop` painted a five-stop `rgba(10, 10, 12, …)` gradient, so there
  was a black band across the top of every page.
- The header bar animated to `rgba(10, 10, 12, 0.85)` through a Framer `animate`
  object. Same band, and it could not simply be tokenised — Framer cannot
  interpolate a `var()`-backed colour, it writes the string to the style
  attribute and the transition snaps. Replaced with a `data-scrolled` attribute
  and a CSS rule pair. On /story the computed result is byte-identical to the
  old hardcoded values: `rgba(10,10,12,.85)`, `0 12px 40px rgba(0,0,0,.55)`.
- Both error fallbacks rebuild `AppLayout`'s background field, with the cyan
  glow and a 60% black vignette written out by hand. A crash on a paper page
  used to flash a completely different site.

**A shadow is not an opacity.** `--header-shadow` is its own token rather than a
`--scrim` alpha, because the two grounds want different kinds of shadow, not
different strengths of one. A 40px blur at 55% black under a bar on warm paper
does not read as depth, it reads as dirt. Paper gets `0 8px 24px` at 7% and
leans on its hairline border instead.

**The mask paid off exactly as designed.** Eleven credential marks recoloured in
one line — `.cred-rail { color: rgb(var(--fg-0) / var(--cred-rest)) }` — because
`.cred-mark` paints `currentColor` through a mask and never had a colour baked
in. No mark file was rebuilt. This is the second time that decision has saved a
pass over the art.

**Scrim versus vignette, settled by what is underneath.** `TopScrim`,
`HeroMedia`'s bottom blend and corner falloff, and the `HonorsPage` top scrim
all moved to `--scrim`, which stays dark in both themes. They sit on
photography, which is its own set of colours regardless of the page ground;
lightening them would not make a gentler scrim, it would make no scrim. The
vignette token is the opposite case — it frames the *page*, so on paper it goes
almost to nothing.

**A build bug that has been shipping for a while, found by grepping the output
rather than the source.** `.glass` declared `backdrop-filter` then
`-webkit-backdrop-filter`. Lightning CSS treats the pair as one logical property
and keeps whichever comes last, so the built stylesheet contained *only* the
prefixed form and every glass panel rendered flat in Firefox. Reversing the
order emits both. The rule now has a comment on it in `tokens.css`, because the
natural way to write it is the broken way.

**A decorative element was scrolling the whole site sideways on phones.**
`DashboardHero`'s ambient wash is 760px wide, centred with `-translate-x-1/2`,
`max-w-none`, and nothing in its ancestor chain clips. On a 390px viewport it
runs from −185px to 575px; the left overhang is free, the right 185px is real
document overflow. Now `w-[min(760px,100vw)]`, which is full-bleed on a phone
and identical above 760px. Measured in-flow overflow at 390px across all seven
light routes: zero.

**One finding I had to walk back, which is the useful part.** Mid-verification
/about showed its body text at `opacity: 0` and /ventures showed four cards
offset at `x: 30` — far enough right to overflow a 390px viewport. Both looked
like real bugs and I wrote them up as real bugs. They are not. There are 40
Framer `initial={{ opacity: 0, … }}` entry animations across 10 files, they
advance only on `requestAnimationFrame`, and the preview window reports
`document.hidden === true`, so no frames were being painted. Forcing two frames
with screenshots walked the opacity up — 0 → 0.117 → 1 — and both pages
resolved correctly. The animations recover; nothing is stranded.

Worth keeping the correction visible rather than quietly deleting the claim,
because this is the *third* time this session that a frozen frame callback has
produced a convincing false positive. Phase 1a had the same thing: the header
never changed colour on scroll, and the code was right the whole time. Any
assertion about this codebase that depends on a frame having been painted has
to be re-checked against `document.hidden` before it is believed, and a
measurement taken in this harness is only trustworthy for things that are true
at layout time.

What survives as a genuine item for 1f is smaller and different: forty entry
animations gating content on opacity still contradicts the project's own rule —
written into `AppLayout` after `popLayout` blanked /story — and the `x: 30`
offsets do produce horizontal overflow for the duration of the animation on a
narrow screen. That is a real if transient layout effect, and the
transform-only `.reveal` system already in `index.css` is the replacement.

Verified: `tsc --noEmit`, `eslint`, `vite build` clean; no `rgba(10,10,12)` or
literal cyan left anywhere in the built stylesheet; no documentation-sourced
classes; story keeps one viewport (733px content box under a 67px header, 6734px
of snap content) and does not scroll the document.

---

## 2026-10-16 (later still) — Phase 1b-i: semantic colour names, no visual change

Split 1b in two on purpose. This half renames ~280 literal utilities to
semantic ones and is provably pixel-neutral; the next half changes the values.
Keeping them apart means the risky commit is six values rather than 280 files.

**Three names, because the literals were doing three different jobs.** A blind
`white` → `ink` replace would have been wrong: `border-white/10` is a hairline,
`bg-white/5` is a tinted panel, and `bg-black/60` is a scrim. Scrim stays dark
in both themes, because a scrim's job is to darken what is under it — a light
scrim on a light page is not a softer effect, it is no effect.

**What is deliberately not migrated, and why it matters.** Everything in
`components/media/*`, the left half of the case file, the lightbox and the
intro curtains keep literal white and black. Those controls sit on top of
photography and video. They are white because the thing behind them is an
image, not because the theme is dark — tokenising them would have turned every
lightbox control invisible the moment the ground goes light. Found by reading
the call sites rather than trusting the counts; the automated pass runs against
an explicit file list for exactly this reason.

**`@theme` rather than `@theme inline`, and this was not the first attempt.**
The first version defined `--color-line: rgb(var(--line))` so the Tailwind
layer would read straight from the existing channel triplets. It built
cleanly and was completely broken: Tailwind can only apply an opacity modifier
to a value it can parse as a colour, so `border-line/10` emitted
`border-color: rgb(var(--line))` — a *solid white* border where a 10% hairline
belonged — and `ring-line/20` was not generated at all. Caught by grepping the
built stylesheet instead of trusting a clean build. With literal hex in
`@theme`, Tailwind emits `#ffffff1a` plus a `color-mix` rule that reads
`var(--color-line)`, which is both correct now and still overridable per scope
later.

**Tailwind 4 was compiling the documentation.** Its automatic source detection
starts at the git root, so `docs/` was being scanned for class names. Two
rules in the stylesheet served to every visitor came from prose: a
`bg-surface/5` written as an *example* of the migration in `REBUILD-PLAN.md`,
and a `ring-white/10` that is part of the quoted description of **another
website's** design system in `REFERENCE-TEARDOWNS.md`. Fixed with
`@import "tailwindcss" source(none)` plus an explicit `@source "./"`.

**A gradient that has never rendered.** `HonorsPage.tsx:108` paints
`to-[rgb(var(--bg-2))]`, and `--bg-2` was never defined. An undefined custom
property makes the declaration invalid at computed-value time, so that card's
gradient has been silently absent. Defined `--bg-2` as the real second surface
step the system should have had.

**Neutrality proven rather than asserted.** Diffed the full multiset of colour
declarations in the built stylesheet against the previous deployed build. No
colour present before is missing after; no new colour appears. The only
substitution is `#ffffff` → `#f5f5f7` on tinted panels, since `ink` is the text
colour rather than pure white — a half-step out of 255 at 5% alpha. Confirmed
in the browser too: `border-line/10` computes to white at 0.1 alpha, and the
dashboard screenshot is indistinguishable from the one taken before the change.
The only elements still carrying literal `white/` on a page are the two in the
dev-only debug panel, which is excluded by design.

---

## 2026-10-16 (later) — Phase 1a: native document scroll

The shell is gone. `html, body, #root { height: 100%; overflow: hidden }` and
the single `[data-scroll-container]` are deleted; the document scrolls. Eight
files moved together.

**The three structural edits:**

- `index.css` — dropped the three `overflow: hidden` rules and the inert
  `scroll-behavior: smooth`, added `scrollbar-gutter: stable` so a modal can
  clamp `<html>` without the page jumping sideways.
- `AppLayout.tsx` — the outer fixed shell and the inner scroller collapse into
  one keyed wrapper. The background became `fixed inset-0` sitting first in the
  DOM, with the content wrapper `relative` over it; no negative z-index, which
  behaves differently depending on whether an ancestor has a background. Both
  `overscroll-behavior: contain` declarations removed — they were killing the
  platform bounce at both ends, which is a large part of why scrolling felt
  dead.
- `scrollLockManager.ts` — 186 lines to ~100. Clamps `<html>` now. The ~30 lines
  that built two throwaway divs to measure scrollbar width are gone, superseded
  by one CSS declaration. `touch-action: none` is gone too, and that one is a
  deliberate removal rather than a port: it was load-bearing on an inner
  container, but on the document it blocks pinch-zoom, which some people need in
  order to read.

**Two renames rather than mechanical substitutions.** `[data-scroll-container]`
was doing two unrelated jobs. The element a dialog marks `aria-hidden` is not
necessarily the element that scrolls, so `AppLayout` now publishes
`[data-app-content]` for that specifically, and `CaseFileModal` targets it.
`Header`'s listener moved to `window`, which let the duplicate-attach ref guard
go: it existed only because the old `querySelector` could return null and skip
the whole setup-and-cleanup branch.

**Verified in the browser, not assumed.** Document scrolls (`scrollHeight` 2134
over an 800 viewport). Header `position: fixed`, `top: 0`, and its background
crosses from transparent to `rgba(10,10,12,.85)` on scroll. `--header-h`
publishes 61–67px depending on breakpoint and the wrapper's `padding-top`
matches it exactly. No horizontal overflow at 390px wide and no offending
element. `/story` gets exactly one viewport, does not scroll the document, and
its snap scroller keeps all ten scenes at 7172px over a 783px box — 844 minus
the 61px header, which is the geometry its snap points were built for. It also
survives navigating away and back with identical geometry; that was the
AnimatePresence `popLayout` bug that used to return a blank page. The story skip
button now resolves `top: 69px` against the viewport instead of landing 75px
low.

The lock manager was exercised on every path: nested lock stays locked until
both holders release, an extra `unlock()` does not drive the count negative,
`forceUnlock()` drops from 2 to 0, scroll offset survives the round trip
exactly, and `clientWidth` never moves off 390 — which is the
`scrollbar-gutter` claim, measured.

`tsc --noEmit`, `eslint`, and `vite build` all clean.

**One thing worth writing down, because it nearly produced a false negative.**
The first run of every scroll assertion failed: the header never changed colour.
The cause was a zero-height preview viewport, where `requestAnimationFrame`
never fires — and the header's listener is rAF-throttled, so no frame meant no
state update. The code was correct the whole time. This is the same failure
class as the project's existing rule against gating content on a keyframed
opacity: anything that only becomes true inside a frame callback is false
forever in a window that never paints a frame.

**Left alone deliberately:** `color-scheme: dark` and every hardcoded colour,
which belong to 1b. `CaseFileModal`'s RoofMate intro gate and its Escape
handling are pre-existing and untouched — a synthetic `Escape` released the
scroll lock but left the dialog mounted at `opacity: 0` with
`pointer-events: auto`. Not caused by this change, but logged here so it is not
rediscovered as a scroll bug later.

---

## 2026-10-16 — Diagnosis and direction

**Shipped before the pivot:** `29866f8` — the credential rail marks are now
links to each org's official homepage, and TNT joined the community row. Live
and verified: `mono-tnt.png` serves 200, the CSS bundle carries all four
`.cred-link` rules, the JS bundle carries `tnt.so` and `noopener noreferrer`.
Every one of the eleven URLs was checked for a 200 with a browser user-agent,
which caught two that would have shipped broken — MEET's real site is
`meet.org`, not the MIT-side volunteer page, and Weizmann's `/en/` path is dead.

TNT's source art needed a new monochrome recovery mode. Its letters sit inside a
white keyline, so the existing `alpha` mode fused T-N-T into one slab. Added
`keyline` to `scripts/build-marks.py`: a 40-wide ramp just off white, which
works because the source is bimodal — min-channel 19..22 across the letters and
arc, 252..255 on the keyline, almost nothing between.

**Then the brief changed.** Said's verdict on the site as it stands: "my website
right now looks horrible especially the scrolling and on mobile too. its too
wide, and there are things happening in the ui that are just bad." Target style:
steven.com, with villafran.co as a secondary motion reference.

**Found the root cause, and it is architectural rather than cosmetic.** The
entire app is a `position: fixed` shell with `html, body, #root` set to
`overflow: hidden`, and all scrolling happens inside one inner
`[data-scroll-container]`. That single decision explains most of the complaint
list: the mobile URL bar can never collapse because it only retracts when the
*document* scrolls, iOS momentum does not get the native fling curve,
`overscroll-behavior: contain` kills the rubber band at both edges, and
`position: fixed` descendants resolve against the wrong containing block. The
last one is already documented in this repo's own CSS comments — the story skip
button landing 75px low was read as a quirk to patch, but it is the symptom.

Two pieces of dead machinery fall out of the same cause:
`html { scroll-behavior: smooth }` cannot fire on an element that does not
scroll, and the `.scroll-rise` system's `animation-timeline: view()` resolves
against the container rather than the viewport.

Eight files are coupled to the container and have to move together — listed in
`REBUILD-PLAN.md` so the rewire does not miss one.

**Second finding: there is no container system at all.** Nine distinct
`max-w` values and nine padding steps, chosen per component. 23 uses of
`max-w-prose` against 3 of `max-w-7xl`, so a 65-character column and a 1280px
block land on the same page. That is the "too wide."

**Resolved the journal-hosting question with DNS rather than assumption.**
`blog.adamelitzur.com` is a `CNAME` to `hashnode.network` — a hosted platform on
a custom subdomain, not code he wrote. So the pattern being admired is not a
pattern we can copy by building. Chose a `/journal` route on this site instead;
full reasoning in `REBUILD-PLAN.md`, but the deciding factor is Said's own
permanence rule: only a file in this repo survives a platform's business
decisions.

**Decisions taken:** rebuild to native document scroll; propose feature cuts
individually rather than cutting unilaterally; foundation before journal;
journal content sourced from the Obsidian vault, Desktop docs and existing
LinkedIn drafts.

**No code written this session.** The brief was explicit about working
structurally and asking before acting, so this session produced the diagnosis,
the plan, and this journal. Phase 1 starts next.

**Flagged, not yet actioned:** six root-level markdown files, none referenced by
the build, the oldest untouched since January. Triage proposed in the plan.
