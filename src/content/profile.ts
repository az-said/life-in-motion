/**
 * Recruiter profile — the single source of truth for the front door.
 *
 * Every fact here is traceable to Said_Azaizah_CV_SBC_2026-09.pdf. If a number
 * changes, it changes here first, then in the CV source, and nowhere else.
 *
 * Rule: no claim in this file may be softer or harder than the CV. The site and
 * the PDF are read side by side by the same person.
 */

import type { OrgId } from "./orgs";

/**
 * The actual PDF on disk. Only two places may reference this filename: the
 * vercel.json redirect and CvRedirect. Everything user-facing links to `/cv`,
 * which is the permanent, card-printed URL.
 */
export const CV_FILE = "/Said-Azaizah-CV.pdf";

/**
 * Two portraits, because the two arrival paths need different things.
 *
 * STUDIO is the half-frame the desktop gate already puts against the right edge
 * of the white breathe screen. The dashboard hero re-renders that same file, at
 * the same width, against the same edge — so crossing from the intro to the
 * page leaves the face exactly where it was and changes only what is behind it.
 * That is the whole bridge: nothing travels, so nothing can land wrong.
 *
 * CANDID is a square crop for phones, which never see the gate and so have
 * nothing to bridge from. The studio frame is literally half a face, cropped
 * down the midline to sit against a screen edge; in a circle it reads as a
 * mistake. Warm and whole beats moody and severed at a career-fair booth.
 *
 * If a full-frame version of the studio shoot turns up, it replaces both.
 */
export const STUDIO_PORTRAIT = "/images/portrait-half.jpg";
export const CANDID_PORTRAIT = "/images/profile/hero-portrait.jpg";

export const PROFILE = {
  name: "Said Azaizah",
  /** Printed on the business card, spoken at every booth. Keep it five words. */
  pitch: "Research infra @ Technion & DESY",
  course: "Computer Science + Economics + Data Science",
  courseCode: "Course 6-14",
  classYear: "MIT '30",
  location: "Cambridge, MA",
  site: "saidazaizah.com",
  siteUrl: "https://saidazaizah.com",
  email: "az_said@mit.edu",
  phone: "+1 617 803 5357",
  phoneHref: "+16178035357",
  linkedin: "https://www.linkedin.com/in/said-azaizah",
  github: "https://github.com/az-said",
  cvPath: "/cv",
} as const;

/** Headline numbers. Four is the limit — a fifth turns a claim into a list. */
export const STATS: ReadonlyArray<{ value: string; label: string }> = [
  { value: "4", label: "labs running PVL" },
  { value: "50+", label: "researchers served" },
  { value: "7,000+", label: "users shipped to" },
  { value: "3", label: "languages, full RTL" },
];

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  role: string;
  org: string;
  period: string;
  /** One line. If it wraps past two on mobile, it is too long. */
  summary: string;
  /** Hard numbers only. No adjectives. */
  metrics: string[];
  links: ProjectLink[];
  /** Deep-dive route on this site, when the admissions archive has the story. */
  more?: string;
}

export const PROJECTS: ReadonlyArray<Project> = [
  {
    id: "pvl",
    name: "Peptide Visual Lab",
    role: "Lead Developer",
    org: "Technion (Prof. Meytal Landau) / DESY-CSSB, Hamburg",
    period: "Sep 2025 — present",
    summary:
      "Structure-prediction platform for amyloid and antimicrobial peptide research.",
    metrics: [
      "50+ researchers across 4 labs",
      "~30 lab-hours/week saved",
      "Adopted by HIFIS (Helmholtz Association)",
      "$600+/month saved off managed cloud",
      "Open-source, MIT-licensed, 2 PyPI packages",
    ],
    links: [
      { label: "Docs", href: "https://az-said.github.io/peptide_prediction/" },
      { label: "Code", href: "https://github.com/az-said/peptide_prediction" },
    ],
    more: "/ventures?focus=pvl-internship",
  },
  {
    id: "clara",
    name: "Clara",
    role: "Co-Builder, Technical Core",
    org: "Independent venture, with Vipul Divyanshu",
    period: "Oct — Nov 2026",
    summary:
      "Trust gateway that lets enterprises hand tasks to consumer AI agents without exposing employee identity: synthetic personas, a masked browser boundary, real values injected only at the final step.",
    metrics: [
      "13,291 Go + 4,913 Rust hand-written LOC: 5 gRPC services + a masking engine",
      "Demo: a planted prompt injection leaks 7 real fields without the gateway, 0 with it",
      "39 architecture decision records, written threat model, SOC 2 control mapping",
      "CI canary gate: a seeded identity in agent-bound traffic fails the build",
    ],
    links: [
      { label: "Code", href: "https://github.com/az-said/clara-gateway" },
    ],
    more: "/clara",
  },
  {
    id: "study-buddy",
    name: "Study Buddy",
    role: "Co-Lead & Principal Engineer",
    org: "AppDev @ MIT",
    period: "Oct 2026 — present",
    summary:
      "Desktop pet for MIT students whose mood is computed from your real Canvas workload, so it never has to ask whether you studied.",
    metrics: [
      "96% of blamed lines across 84 files, 37 of 46 commits",
      "277 tests passing; 171 run headless in 0.39s with no GUI toolkit",
      "Python 3.13 + PySide6/QML, packaged for macOS and Windows in CI",
      "19 logged architecture decisions, each with its rejected alternatives",
    ],
    links: [{ label: "Live", href: "https://study-buddy-dhz.pages.dev" }],
  },
  {
    id: "interlock",
    name: "Interlock",
    role: "Co-Founder",
    org: "Battle of the Coasts — Cloud AI track",
    period: "Sep 2026 — present",
    summary:
      "Commit-gate and receipt layer that makes AI-agent payments at-most-once and auditable.",
    metrics: [
      "Plain retry pays wrong in 9 of 10 injected faults; the gate, 0",
      "Validated on live Stripe test mode",
      "Public claims ledger — every published number reproduced by a script in the repo",
    ],
    links: [{ label: "Live", href: "https://interlock-self.vercel.app" }],
    more: "/ventures?focus=interlock",
  },
  {
    id: "meet-crowdfunding",
    name: "MEET Crowdfunding",
    role: "Technical Product Manager",
    org: "MEET — Middle East Entrepreneurs of Tomorrow",
    period: "2026",
    summary:
      "Investment platform for student startups, built solo end to end.",
    metrics: [
      "7,000+ users across 14 student startups",
      "Shipped in 44 days",
      "Three languages with full RTL",
      "React · TypeScript · Supabase · Cloudflare",
    ],
    links: [{ label: "Live", href: "https://meet-kickstarter.com" }],
    more: "/ventures?focus=meet",
  },
  {
    id: "roofmate",
    name: "RoofMate",
    role: "Co-Founder & CTO",
    org: "AppsFlyer Accelerator",
    period: "Jan 2024 — present",
    summary:
      "Roommate matching for Israeli and Palestinian students, matched on habits rather than nationality.",
    metrics: [
      "500+ signups, 4 university partnerships, Haifa pilot planned",
      "11-person team shipped the Android MVP",
      "Bias-aware matching on MongoDB vector search + HuggingFace embeddings",
    ],
    links: [
      { label: "Code", href: "https://github.com/az-said/RoofMateExpoNight" },
    ],
    more: "/ventures?focus=roofmate",
  },
];

/**
 * Short credibility line under the projects. Institutions, not adjectives.
 *
 * Every entry is a selection someone else made — an admission, a placement, a
 * win. That is the only thing this row is for. The moment a chip becomes a
 * self-assessment it stops being evidence and starts being a résumé cliché, so
 * a chip that cannot name who did the selecting does not belong here.
 *
 * Languages are the exception and they earn it: at a career fair they are a
 * hard fact a recruiter screens on, and they are on the CV header.
 */
export const AFFILIATIONS: ReadonlyArray<string> = [
  "Venture Partner, Contrary — 1 of ~25 across 40+ North American campuses",
  "Martin Trust Center — Orbit Ambassador & Student Board of Advisors",
  "DESY Delegate — 1 of 3 selected in Israel",
  "1st Place, HUJI AI Hackathon",
  "CS Instructor, MEET — 120 binational students",
  "BetterMind Labs — Advanced Track, top 9 of ~1,100 applicants",
  "Sharpies Elite Tech Talent Cohort — selected 2025",
  "Arabic · Hebrew · English",
];

/**
 * The credential rail under the hero — the marks a stranger recognizes before
 * they have read a single line.
 *
 * Two rows, because the two claims are not the same claim. "Selected by" says
 * someone else did the choosing: every org here admitted, hired, or appointed
 * him, which is the same rule that governs AFFILIATIONS below. COMMUNITY_RAIL
 * says he shows up. Collapsing them into one row would quietly upgrade the
 * second set into the first, which is the one failure mode that would actually
 * cost him something in front of a recruiter who checks.
 *
 * Order is descending recognition, with MEET deliberately last — it is the
 * longest mark in the set and closes the row instead of splitting it.
 *
 * Membership is decided by that rule alone rather than by which logo files
 * happen to exist. AppsFlyer, HUJI and BetterMind are just as real and live in
 * AFFILIATIONS.
 *
 * This is set as logos now, which it was not before. The reason it used to be
 * type is that the source art was unusable — opaque white plates punching holes
 * in a dark page, a watermark checkerboard baked into MIT's background, a
 * Weizmann lockup on half a black slab, six heights and three different whites,
 * the whole thing reading as a sponsor wall from a school fair. What changed is
 * that every mark was flattened to one white-on-alpha system offline and is now
 * drawn as a mask at optically equalized weight (see `OrgMark`), so the rail is
 * one material rather than ten imports.
 *
 * Every id here must have a `mark` in ORGS. The rail falls back to the wordmark
 * if one is missing, so a bad id degrades to the old typographic row instead of
 * to a hole.
 */
export const CREDENTIAL_RAIL: ReadonlyArray<OrgId> = [
  "MIT",
  "CONTRARY",
  "TECHNION",
  "DESY",
  "WEIZMANN",
  "TRUST_CENTER",
  "MEET",
];

/**
 * The second, quieter row: rooms he is in, not rooms that picked him.
 *
 * Rendered smaller and dimmer than CREDENTIAL_RAIL on purpose. The hierarchy is
 * the honesty — a viewer reads size as confidence, so these marks have to look
 * like context rather than credentials.
 */
export const COMMUNITY_RAIL: ReadonlyArray<OrgId> = ["YC", "TNT", "ZFELLOWS", "RHO"];

/** Routes worth surfacing to someone who has more than forty seconds. */
export const DEEPER: ReadonlyArray<{ label: string; to: string; note: string }> = [
  { label: "Story", to: "/story", note: "The long version, told in sequence" },
  { label: "Ventures", to: "/ventures", note: "Case files with evidence" },
  { label: "Atlas", to: "/atlas", note: "Everything, on a timeline" },
  { label: "Honors", to: "/honors", note: "Recognition and selection" },
  { label: "About", to: "/about", note: "Background and philosophy" },
];
