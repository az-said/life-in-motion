import { useEffect } from "react";
import {
  smoothScrollSupported,
  startSmoothScroll,
  stopSmoothScroll,
} from "../utils/smoothScroll";

const WATCHED_QUERIES = [
  "(min-width: 768px) and (pointer: fine)",
  "(prefers-reduced-motion: reduce)",
];

/**
 * Owns the lifetime of the scroll-smoothing instance.
 *
 * Mounted once, in AppLayout. The reasoning for the smoothing itself, and for
 * every condition it is gated on, is in `smoothScroll.ts`; this hook only
 * decides *when* that module should hold an instance.
 *
 * Two inputs:
 *
 *   - `enabled`, which the caller passes false for on routes that own their
 *     own scrolling. Today that is /story and its snap scroller.
 *   - The environment, watched live. A visitor who turns reduced motion on,
 *     or drags a window from a laptop screen onto a touch display, gets the
 *     right behaviour without a reload. This is cheap to support and the
 *     alternative — reading the queries once on mount — is the kind of thing
 *     that is correct in every test and wrong for the one person who needs it.
 */
export function useSmoothScroll(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) {
      stopSmoothScroll();
      return;
    }

    const sync = () => {
      if (smoothScrollSupported()) startSmoothScroll();
      else stopSmoothScroll();
    };

    sync();

    const lists = WATCHED_QUERIES.map((q) => window.matchMedia(q));
    lists.forEach((l) => l.addEventListener("change", sync));

    return () => {
      lists.forEach((l) => l.removeEventListener("change", sync));
      stopSmoothScroll();
    };
  }, [enabled]);
}
