import Lenis from "lenis";

/**
 * Scroll smoothing.
 *
 * This is the single largest difference in feel between this site and the
 * three it is being measured against. steven.com, adamelitzur.com and
 * jobsrunway.com all run a smoothing layer; a raw wheel event moves the page
 * in hard discrete jumps of whatever the OS decided a notch is worth, and
 * every scroll-linked animation on the page inherits that staircase. Smoothing
 * does not add motion, it removes quantisation from motion that already
 * exists — which is why the same `.scroll-rise` keyframes read as cheap
 * without it and as composed with it.
 *
 * ## Why Lenis and not a transform-based scroller
 *
 * Lenis drives the real document scroll position every frame. It does not
 * translate a wrapper element, which is what the library this site used to be
 * built around did, and which is what cost the site native scroll restoration,
 * the mobile address-bar retraction, `position: fixed` resolving against the
 * viewport, and `animation-timeline: view()` measuring against the viewport
 * instead of a container. All of that was dug out by hand (see index.css) and
 * none of it is going back. Because Lenis moves the genuine scroll offset,
 * every one of those keeps working, `.scroll-rise` included.
 *
 * ## Where it is off, and why
 *
 * **Touch.** `syncTouch` stays false, so a finger gets the platform's own
 * fling curve and rubber band. Taking those over is how a site starts feeling
 * wrong on a phone in a way nobody can name, and on this site specifically it
 * would re-break the address-bar retraction that was just recovered.
 *
 * **Coarse pointers and narrow viewports.** Gated on
 * `(min-width: 768px) and (pointer: fine)`. Below that there is no wheel to
 * smooth, so the instance would be pure overhead.
 *
 * **Reduced motion.** Honoured twice over: the media query is checked here
 * before the instance is created at all, and `respectPrefersReducedMotion`
 * tells Lenis to force `lerp: 1` if the preference flips while it is alive.
 *
 * **The story route.** It owns a snap scroller inside a `100dvh` box with
 * `overflow: hidden` on the wrapper, so the document does not scroll there and
 * a smoothing layer has nothing to do but interfere with the snap points.
 *
 * ## The two things it has to be told about
 *
 * Lenis holds its own idea of where the page is. Anything that moves the
 * document behind its back leaves that idea stale, and Lenis then eases back
 * to the position it still believes in. Two things in this app do exactly
 * that, and both route through here:
 *
 *   - `ScrollToTop` on a route change, via `scrollToTopInstant`.
 *   - `scrollLockManager` clamping `<html>` for a modal, via `pause`/`resume`.
 *
 * Without the pause a modal would sit still while the page eased underneath
 * it, which is the single most obvious smoothing bug there is.
 */

const ENABLE_QUERY = "(min-width: 768px) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

let lenis: Lenis | null = null;

/**
 * Depth, not a boolean. A modal can open over a modal, and a route change can
 * land while one is open; a flag would let the inner close re-start smoothing
 * while the outer still holds the page clamped.
 */
let pauseDepth = 0;

/** Whether this environment should have smoothing at all. */
export function smoothScrollSupported(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return false;
  return window.matchMedia(ENABLE_QUERY).matches;
}

/**
 * Create the instance, or do nothing if one already exists or this
 * environment should not have one.
 */
export function startSmoothScroll(): void {
  if (lenis || !smoothScrollSupported()) return;

  lenis = new Lenis({
    /*
     * 0.1 is the figure the reference sites land near, and it is a real
     * tradeoff rather than a taste: it is the fraction of the remaining
     * distance covered per frame, so at 60fps the page closes about 65% of a
     * gap in six frames. Lower reads as syrup and makes the site feel like it
     * is lagging the input. Higher stops being perceptible at all.
     */
    lerp: 0.1,
    smoothWheel: true,

    // The platform owns touch. See the note above.
    syncTouch: false,

    /*
     * Lenis runs its own rAF. The alternative is threading a ticker through
     * the app so Lenis and Framer share one, which is worth doing when a
     * scroll value has to drive a Framer animation in the same frame. Nothing
     * here does: every scroll-linked animation on this site is CSS, on
     * `animation-timeline: view()`, driven by the browser off the main thread.
     */
    autoRaf: true,

    /*
     * Belt and braces. `smoothScrollSupported` already refuses to construct
     * this under reduced motion, and useSmoothScroll tears the instance down
     * if the preference flips while the page is open. This is the third net,
     * and it costs nothing: Lenis forces `lerp: 1` and makes programmatic
     * scrolls instant rather than animating them.
     */
    respectReducedMotion: true,

    /*
     * Off. React Router owns in-page navigation, and letting Lenis also claim
     * anchor clicks means two things animating the same scroll position.
     */
    anchors: false,
  });

  // A lock can be taken before the instance exists — a direct load of a route
  // that opens a modal on mount. Honour the depth we already have.
  if (pauseDepth > 0) lenis.stop();
}

/** Tear the instance down and release its rAF. */
export function stopSmoothScroll(): void {
  lenis?.destroy();
  lenis = null;
}

/**
 * Hold smoothing while something else owns the scroll position.
 *
 * Paired with `resume`, ref-counted. Safe to call when no instance exists:
 * the depth is still tracked, so an instance created later starts paused.
 */
export function pause(): void {
  pauseDepth += 1;
  if (pauseDepth === 1) lenis?.stop();
}

export function resume(): void {
  if (pauseDepth === 0) return;
  pauseDepth -= 1;
  if (pauseDepth === 0) lenis?.start();
}

/** Drop the pause depth to zero whatever it was. Mirrors `forceUnlock`. */
export function resumeAll(): void {
  pauseDepth = 0;
  lenis?.start();
}

/**
 * Jump to an offset with no easing, and tell Lenis that is where the page now
 * is. A bare `window.scrollTo` would move the document and leave Lenis
 * believing the old offset, so the next wheel event would ease the reader
 * back to the position they just navigated away from.
 *
 * `force` matters here: without it Lenis refuses programmatic scrolls while
 * stopped, which is precisely the state the scroll lock leaves it in and
 * precisely when the lock needs to restore a position.
 *
 * Falls through to the native call when there is no instance, which is the
 * mobile and reduced-motion path.
 */
export function scrollToInstant(top: number): void {
  if (lenis) {
    lenis.scrollTo(top, { immediate: true, force: true });
    return;
  }
  window.scrollTo({ top, left: 0, behavior: "auto" });
}

/** The route-change case. */
export function scrollToTopInstant(): void {
  scrollToInstant(0);
}
