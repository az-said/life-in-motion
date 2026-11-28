import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_NAME, SITE_TITLE } from "../../content/meta";
import { clsx } from "clsx";
import OverlayMenu from "../nav/OverlayMenu";
import SmileLogo from "../ui/SmileLogo";
import SoundToggle from "../ui/SoundToggle";
import { useSound } from "../../app/providers/soundContext";
import HeaderBackdrop from "./HeaderBackdrop";

const ROUTE_LABELS: Record<string, string> = {
  "/": "Story",
  "/dashboard": "Profile",
  "/story": "Story",
  "/honors": "Honors",
  "/ventures": "Ventures",
  "/clara": "Clara",
  "/atlas": "Atlas",
  "/books": "Books",
  "/about": "About",
  "/contact": "Contact",
};

export default function Header() {
  const location = useLocation();
  const sectionLabel = ROUTE_LABELS[location.pathname] || "";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, right: 0 });
  const { play } = useSound();

  /*
   * Does the header sit on a scrolled page? Drives the backdrop below.
   *
   * On `window` now that the document scrolls. The old version queried for
   * `[data-scroll-container]` and silently did nothing when it was not there —
   * which also meant a ref guard against double-attaching, and a cleanup that
   * only ran on the branch where the element had been found. `window` is always
   * present, so the effect is just an add and a remove.
   *
   * The rAF throttle stays: scroll fires far more often than a boolean can
   * change, and reading `scrollY` inside the frame keeps the measurement with
   * the paint rather than ahead of it. `setIsScrolled` is passed a function
   * that returns the previous value unchanged when the boolean has not flipped,
   * so React bails out of the re-render instead of re-running the whole header.
   */
  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;

      rafId = requestAnimationFrame(() => {
        rafId = null;
        const shouldBeScrolled = window.scrollY > 10;
        setIsScrolled((prev) => (prev === shouldBeScrolled ? prev : shouldBeScrolled));
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // A reload restoring a mid-page offset must not paint one frame of
    // transparent header before the first scroll event arrives.
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Publish the header's real height as --header-h so the scroll container can
  // pad by exactly that much. It used to be hardcoded at 57px while the header
  // actually measures 67px, which slid the top 10px of every page underneath.
  // Measuring instead of guessing also survives the section chip appearing,
  // the font loading, and any future control landing in the row.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const publish = () => {
      document.documentElement.style.setProperty(
        "--header-h",
        `${Math.round(el.getBoundingClientRect().height)}px`,
      );
    };

    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const menuId = "navigation-menu";

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    play("hover");
    setIsMenuOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsMenuOpen(false);
    }, 100);
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  // Get button position - FIXED VERSION with debouncing
  useEffect(() => {
    if (!isMenuOpen) return;
    
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    
    const updatePosition = () => {
      if (menuButtonRef.current) {
        const rect = menuButtonRef.current.getBoundingClientRect();
        const newPosition = {
          top: rect.bottom + 8,
          right: window.innerWidth - rect.right,
        };
        
        // Only update if position actually changed
        setButtonPosition(prev => {
          if (prev.top === newPosition.top && prev.right === newPosition.right) {
            return prev;
          }
          return newPosition;
        });
      }
    };
    
    const debouncedUpdate = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(updatePosition, 150);
    };
    
    updatePosition(); // Initial position
    window.addEventListener('resize', debouncedUpdate);
    return () => {
      window.removeEventListener('resize', debouncedUpdate);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Header Backdrop - Shallow scrim gradient behind header for smooth transition */}
      <HeaderBackdrop />
      
      {/* The scrolled/at-rest appearance is a CSS class pair driven by
          `data-scrolled`, not a Framer `animate` object, and the reason is the
          tokens. The bar used to animate to the literal `rgba(10, 10, 12, …)`,
          which is the dark ground — on paper that painted a black band across
          the top of every page. The colour has to come from `--bg-0` so it
          follows the theme, and Framer cannot interpolate a `var()`-backed
          colour: it hands the string to the style attribute and the transition
          snaps. CSS transitions on a custom-property-derived colour work fine,
          so the rules live in index.css under `[data-header]`.

          A transition rather than a keyframed animation, deliberately — the
          house rule against animating opacity is about a frozen `0%` frame in a
          backgrounded tab, and a transition has no frame to freeze in. Worst
          case here is the bar arriving at its final colour instantly. */}
      <div
        ref={headerRef}
        // Tighter vertical padding on a phone. The controls inside grew to 44px
        // tap targets, which would otherwise push the bar to ~77px and eat the
        // top of every page. Height is measured and published as --header-h
        // below, so the page offset follows automatically either way.
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-2 sm:px-6 sm:py-4 border-b border-line/10"
        data-header
        data-scrolled={isScrolled ? "" : undefined}
      >
        {/* min-w-0 lets this column shrink instead of forcing the row wider than
            the viewport, so the title truncates rather than wrapping the header
            onto a second line. */}
        <div className="flex min-w-0 items-center gap-3">
          <SmileLogo className="w-6 h-6 shrink-0 text-[rgb(var(--fg-0))]" />
          <h1 className="truncate text-sm font-medium tracking-tight text-[rgb(var(--fg-0))]">
            <span className="sm:hidden">{SITE_NAME}</span>
            <span className="hidden sm:inline">{SITE_TITLE}</span>
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          {sectionLabel && location.pathname !== "/" && (
            <span
              className={clsx(
                "text-xs tracking-wide uppercase transition-colors",
                "px-3 py-1 rounded-md",
                "bg-ink/10 text-[rgb(var(--fg-0))] font-medium"
              )}
            >
              {sectionLabel}
            </span>
          )}

          <SoundToggle size="sm" />
          
          <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              ref={menuButtonRef}
              type="button"
              data-menu-button
              onClick={() => {
                play("click");
                setIsMenuOpen(!isMenuOpen);
              }}
              aria-controls={menuId}
              className={clsx(
                // 44px box on a phone, original compact padding from `sm` up.
                // This was a 34px target in the top corner of the screen — the
                // hardest place on a phone to hit accurately.
                "inline-flex h-11 w-11 items-center justify-center sm:h-auto sm:w-auto sm:p-2",
                "rounded-md transition-all duration-200 ease-out",
                "hover:bg-ink/5 active:bg-ink/10",
                "border border-line/10 hover:border-line/20",
                "hover:-translate-y-0.5 active:translate-y-0",
                "hover:shadow-[0_4px_12px_rgba(120,220,255,0.15)]",
                "focus:outline-none focus:ring-2 focus:ring-line/20 focus:ring-offset-2 focus:ring-offset-transparent"
              )}
              aria-label="Menu"
              aria-expanded={isMenuOpen}
            >
              <motion.div
                initial={false}
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {isMenuOpen ? (
                  <X className="w-4 h-4 text-[rgb(var(--fg-0))]" />
                ) : (
                  <Menu className="w-4 h-4 text-[rgb(var(--fg-0))]" />
                )}
              </motion.div>
            </button>

            <OverlayMenu 
              id={menuId} 
              isOpen={isMenuOpen} 
              onClose={() => setIsMenuOpen(false)}
              buttonPosition={buttonPosition}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            />
          </div>
        </div>
      </div>
    </>
  );
}