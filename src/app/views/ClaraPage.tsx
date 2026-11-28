import { ArrowUpRight } from "lucide-react";
import Container from "../../components/layout/Container";
import SEOHead from "../../components/ui/SEOHead";
import { CLARA } from "../../content/clara";

/**
 * ClaraPage — one case study, told in the dashboard's register.
 *
 * Motion follows the house split: `.reveal` above the fold, fired once on
 * mount; `.scroll-rise` below it, scrubbed by scroll position. Neither touches
 * opacity, so the worst case in a backgrounded tab is a block sitting a little
 * low, never a block nobody can read.
 *
 * The demo GIF is the page's one heavy asset (~1.1 MB). It sits below the
 * fold and loads lazily, with its intrinsic dimensions declared so the page
 * never shifts under the reader while it arrives.
 */
export default function ClaraPage() {
  return (
    <>
      <SEOHead title="Clara" description={CLARA.seoDescription} />

      <div className="pb-12">
        <Container className="py-section">
          {/* ---------- Header ---------- */}
          <header>
            <p className="reveal text-label font-sans font-medium uppercase text-[rgb(var(--fg-1))]/55">
              Case study
            </p>
            <h1 className="reveal reveal-1 mt-4 text-h1 text-[rgb(var(--fg-0))]">
              {CLARA.name}
            </h1>
            <p className="reveal reveal-2 mt-6 max-w-prose text-lead text-[rgb(var(--fg-1))]">
              {CLARA.lead}
            </p>

            <p className="reveal reveal-3 mt-6 text-meta text-[rgb(var(--fg-1))]/60">
              {CLARA.period} · Co-built with{" "}
              <a
                href={CLARA.partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[rgb(var(--fg-1))] underline decoration-line/30 underline-offset-4 transition-colors hover:text-[rgb(var(--accent))]"
              >
                {CLARA.partner.name}
              </a>
            </p>

            <div className="reveal reveal-4 mt-6 flex flex-wrap items-center gap-2">
              <a
                href={CLARA.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-line/15 bg-ink/[0.04] px-4 text-sm font-medium text-[rgb(var(--fg-0))] transition-colors hover:border-line/25 hover:text-[rgb(var(--accent))] focus:outline-none focus-visible:ring-2 focus-visible:ring-line/30"
              >
                github.com/az-said/clara-gateway
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </header>

          {/* ---------- Problem ---------- */}
          <section className="mt-section" aria-labelledby="clara-problem">
            <h2
              id="clara-problem"
              className="scroll-rise text-h2 text-[rgb(var(--fg-0))]"
            >
              The problem
            </h2>
            <div className="mt-6 max-w-prose space-y-5">
              {CLARA.problem.map((paragraph) => (
                <p
                  key={paragraph}
                  className="scroll-rise text-body leading-relaxed text-[rgb(var(--fg-1))]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {/* ---------- Mechanism ---------- */}
          <section className="mt-section" aria-labelledby="clara-how">
            <h2
              id="clara-how"
              className="scroll-rise text-h2 text-[rgb(var(--fg-0))]"
            >
              What Clara does
            </h2>
            <p className="scroll-rise mt-6 max-w-prose text-body leading-relaxed text-[rgb(var(--fg-1))]">
              {CLARA.how}
            </p>
          </section>

          {/* ---------- Demo ---------- */}
          <section className="mt-section" aria-labelledby="clara-demo">
            <h2
              id="clara-demo"
              className="scroll-rise text-h2 text-[rgb(var(--fg-0))]"
            >
              The demo
            </h2>
            <div className="mt-6 max-w-prose space-y-5">
              {CLARA.demo.story.map((paragraph) => (
                <p
                  key={paragraph}
                  className="scroll-rise text-body leading-relaxed text-[rgb(var(--fg-1))]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <figure className="scroll-rise mt-10">
              <div className="overflow-hidden rounded-xl border border-line/15 bg-ink/[0.03]">
                <img
                  src={CLARA.demo.gif}
                  alt="Two side-by-side runs of the same airline booking by an AI agent. The run without Clara leaks 7 real profile fields to a planted prompt injection; the run with Clara hands the attacker only decoy persona values."
                  width={CLARA.demo.width}
                  height={CLARA.demo.height}
                  loading="lazy"
                  className="block w-full"
                />
              </div>
              <figcaption className="mt-3 text-meta text-[rgb(var(--fg-1))]/60">
                {CLARA.demo.caption}
              </figcaption>
            </figure>
          </section>

          {/* ---------- Build facts ---------- */}
          <section className="mt-section" aria-labelledby="clara-build">
            <h2
              id="clara-build"
              className="scroll-rise text-h2 text-[rgb(var(--fg-0))]"
            >
              How it is built
            </h2>
            <ul className="mt-6 max-w-prose space-y-3">
              {CLARA.build.map((fact) => (
                <li
                  key={fact}
                  className="scroll-rise flex gap-3 text-body leading-relaxed text-[rgb(var(--fg-1))]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.72em] h-px w-3 flex-none bg-[rgb(var(--accent))]/70"
                  />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- Status ---------- */}
          <section className="mt-section" aria-labelledby="clara-status">
            <h2
              id="clara-status"
              className="scroll-rise text-h2 text-[rgb(var(--fg-0))]"
            >
              Where it stands
            </h2>
            <p className="scroll-rise mt-6 max-w-prose text-body leading-relaxed text-[rgb(var(--fg-1))]">
              {CLARA.status} Everything above is in the open repository:
              the services, the masking engine, the decision records, and the
              demo you can run yourself.
            </p>
            <div className="scroll-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={CLARA.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[rgb(var(--fg-0))] underline-offset-4 transition-colors hover:text-[rgb(var(--accent))] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-line/30"
              >
                Read the code
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={CLARA.partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-[rgb(var(--fg-1))]/70 underline-offset-4 transition-colors hover:text-[rgb(var(--fg-0))] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-line/30"
              >
                Co-built with Vipul Divyanshu
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>
        </Container>
      </div>
    </>
  );
}
