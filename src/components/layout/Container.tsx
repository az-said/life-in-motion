import type { ReactNode } from "react";
import { clsx } from "clsx";
import { CONTAINER } from "../../styles/tokens";

interface ContainerProps {
  children: ReactNode;
  /** Max-width variant. Leave it alone unless you have a reason. */
  size?: keyof typeof CONTAINER;
  /** Horizontal padding. `gutter` is the page edge; `none` opts out. */
  padding?: "gutter" | "none";
  className?: string;
}

/**
 * Container — the one thing that decides how wide the page is.
 *
 * Every route-level view should wrap its content in exactly one of these and
 * then never set a `max-w-*` or an `px-*` on a page shell again. Before this
 * was enforced the site had four different page widths and three different
 * edge paddings depending on which file you happened to be looking at, which
 * is the single biggest reason the old build read as "too wide" on a phone and
 * unmoored on a laptop: nothing lined up vertically between routes.
 *
 * The padding is the `--spacing-gutter` token, `clamp(1.25rem, 5vw, 4rem)`.
 * One fluid value rather than `px-4 sm:px-6 lg:px-8`, so the margin grows
 * continuously with the window instead of snapping at two breakpoints. At
 * 390px that is 20px of edge; at 1512px it is 64px.
 */
export default function Container({
  children,
  size = "shell",
  padding = "gutter",
  className,
}: ContainerProps) {
  return (
    <div
      className={clsx(
        CONTAINER[size],
        "mx-auto",
        padding === "gutter" && "px-gutter",
        className
      )}
    >
      {children}
    </div>
  );
}
