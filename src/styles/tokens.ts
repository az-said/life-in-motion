/**
 * The TypeScript side of the design tokens.
 *
 * Most of the system does not live here. Type, colour, container width and the
 * spacing rhythm are all `@theme` entries in index.css, which means Tailwind
 * compiles them into real utilities (`text-h2`, `max-w-shell`, `py-section`)
 * that any component can use without importing anything. That is the right
 * place for them: a token you can only reach through a TS import is a token
 * half the codebase will not use.
 *
 * What stays in this file is the small set of named *choices* that a component
 * has to make at runtime — a prop value mapping to a class. Right now that is
 * one thing: how wide a Container is.
 *
 * This file used to also carry TYPOGRAPHY, RADIUS and MOTION presets. All three
 * had zero call sites, and TYPOGRAPHY had drifted into contradicting the real
 * scale (it specified `font-bold` headings; headings are 400 everywhere now).
 * Dead tokens that disagree with live ones are worse than no tokens, so they
 * are gone.
 */

/**
 * Container widths.
 *
 * `shell` is the default and should be the answer almost every time. It is
 * 72rem / 1152px, which on a 1512px laptop leaves the page at about 76% of the
 * window. That number is not arbitrary: it is what steven.com runs, and the
 * reason their pages feel composed rather than stretched is that the measure
 * never grows past the point where the eye has to travel to find the start of
 * the next line.
 *
 * The rest are escapes, in descending order of how often they are justified:
 * `prose` for running text, `wide` for a grid that genuinely needs the room,
 * `full` for something edge-to-edge. The numbered sizes are legacy and only
 * still here because a few pages have not been moved over yet.
 */
export const CONTAINER = {
  shell: "max-w-shell",
  wide: "max-w-shell-wide",
  prose: "max-w-prose",
  full: "max-w-full",
  // Legacy. Prefer `shell`.
  "7xl": "max-w-7xl",
  "6xl": "max-w-6xl",
  "4xl": "max-w-4xl",
  "3xl": "max-w-3xl",
  "2xl": "max-w-2xl",
} as const;

/**
 * Spacing presets, kept only because Section.tsx still imports them.
 *
 * Do not reach for these in new code. The `--spacing-*` tokens in index.css
 * give you `px-gutter`, `py-section` and `mt-block`, which are fluid across
 * the whole viewport range instead of jumping at two breakpoints.
 */
export const SPACING = {
  pageX: "px-6 md:px-12 lg:px-16",
  pageY: "py-12",
  pageYLarge: "py-16 md:py-24",
  section: "space-y-8 md:space-y-12",
  sectionLarge: "space-y-24 md:space-y-32",
  card: "p-6 md:p-8",
  cardLarge: "p-8 md:p-12 lg:p-16",
} as const;
