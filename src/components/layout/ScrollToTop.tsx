/**
 * Resets scroll position on route change.
 *
 * The document is what scrolls, so this is `window.scrollTo` rather than a
 * lookup for an inner container. Two routes opt out:
 *
 *   - The story route owns a snap scroller and manages its own position.
 *   - **Any route entered while a modal holds the scroll lock.** The lock
 *     clamps `<html>` and remembers an offset to restore on close; scrolling
 *     underneath it would make that restore land somewhere the reader never
 *     was.
 *
 * Routed through `smoothScroll` rather than calling `window.scrollTo`
 * directly. The smoothing layer tracks its own target offset, and a native
 * scroll behind its back leaves that target pointing at the previous page's
 * position — the new route would open at the top and then ease itself back
 * down to wherever the reader had been on the old one.
 */

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollLockManager } from "../../utils/scrollLockManager";
import { scrollToTopInstant } from "../../utils/smoothScroll";

export default function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    if (scrollLockManager.getState().isLocked) return;
    if (location.pathname === "/story") return;

    scrollToTopInstant();
  }, [location.pathname]);

  return null;
}
