# Said Azaizah

Research infra @ Technion & DESY.
MIT '30, Course 6-14 (Computer Science, Economics, Data Science).

- Site: https://saidazaizah.com
- CV (always current): https://saidazaizah.com/cv
- Email: az_said@mit.edu
- Phone: +1 617 803 5357
- LinkedIn: https://www.linkedin.com/in/said-azaizah
- GitHub: https://github.com/az-said

Cambridge, MA. Arabic (native), Hebrew (native), English (fluent).
Work authorization: F-1 international student.

## Selected work

### Peptide Visual Lab — Lead Developer (Sep 2025–present)

Structure-prediction platform for amyloid and antimicrobial peptide research,
built for Prof. Meytal Landau's lab at the Technion and DESY-CSSB in Hamburg.

- 50+ researchers across 4 labs; ~30 lab-hours/week saved
- Adopted by HIFIS (Helmholtz Association) after multiple evaluation rounds
- Migrated off managed cloud to self-hosted Kubernetes, saving $600+/month
- Open-source, MIT-licensed; two published PyPI packages; methods paper in preparation
- Docs: https://az-said.github.io/peptide_prediction/
- Code: https://github.com/az-said/peptide_prediction

### Clara — Co-Builder, Technical Core (Oct–Nov 2026)

Trust gateway between a company's employees and the consumer AI agents they
already use. The agent works on a synthetic persona inside a controlled
Chromium browser; real identity, credentials and payment are substituted only
at the final, policy-approved step. Co-built with Vipul Divyanshu.

- 5 gRPC services in Go (gateway, router, vault, policy, browser worker with masked-DOM projection) + a Rust masking engine that also builds to WebAssembly
- 13,291 Go and 4,913 Rust hand-written LOC; 39 architecture decision records; written threat model and SOC 2 control mapping
- Single execution boundary for persona-to-real substitution; signed tamper-evident audit chain with crypto-shred; egress DLP with keyed digests; fail-closed PII classification
- One-time virtual cards; Web Bot Auth / RFC 9421 signed agent identity, aligned with Visa TAP and Mastercard Agent Pay
- Demo: a planted prompt injection exfiltrates 7 real profile fields without the gateway, 0 real identity fields with it; all demo data is generated canaries
- CI on every push: race-enabled Go tests, Rust tests, proto lint/breaking gates, and a canary gate that fails the build on any seeded identity in agent-bound traffic
- The venture is on hold; the build is finished and public
- Code: https://github.com/az-said/clara-gateway
- Case study: https://saidazaizah.com/clara

### Study Buddy — Co-Lead & Principal Engineer (Oct 2026–present)

Canvas-connected desktop pet for MIT students. A creature lives on your desktop
and its mood is computed from your real assignment load, so the app never has to
ask whether you studied. Built at AppDev @ MIT.

- Python 3.13 with PySide6 and QML, SQLite via SQLModel, packaged for macOS and Windows with BeeWare Briefcase
- 96% of blamed lines across 84 files; 37 of 46 commits on main
- Lower three layers import no GUI toolkit, so 171 of the 277 tests run headless in 0.39s
- Canvas LMS client with RFC 5988 pagination, keychain-backed tokens, five error classes
- Two native window shims, PyObjC on macOS and ctypes on Windows
- 19 logged architecture decisions, each with its rejected alternatives
- Three other student contributors; the gamified dashboard and the shared urgency refactor are theirs
- Not yet released: no public build, no users, repository private pending a team licence decision
- Site: https://study-buddy-dhz.pages.dev

### Interlock — Co-Founder (Sep 2026–present)

Commit-gate and receipt layer that makes AI-agent payments at-most-once and
auditable.

- Validated on live Stripe test mode: plain retry pays wrong in 9 of 10 injected
  faults; the gate, 0
- Public claims ledger — every published number is reproduced by a script in the
  repo, and an unledgered number is classified as a bug
- Built for Battle of the Coasts, Cloud AI track
- Live: https://interlock-self.vercel.app

### MEET Crowdfunding — Technical Product Manager

Investment platform for student startups, built solo.

- 7,000+ users across 14 student startups
- Shipped in 44 days
- Three languages with full RTL
- React, TypeScript, Supabase, Cloudflare
- Live: https://meet-kickstarter.com

### RoofMate — Co-Founder & CTO (Jan 2024–present)

Roommate matching for Israeli and Palestinian students, matched on interests and
habits rather than nationality.

- Led an 11-person binational team to ship the Android MVP
- 500+ signups, 4 university partnerships, Haifa pilot planned
- Bias-aware matching on MongoDB vector search and HuggingFace embeddings
- AppsFlyer Accelerator
- Code: https://github.com/az-said/RoofMateExpoNight

## Positions and selection

- Venture Partner, Contrary (Sep 2026–present) — selected as 1 of ~25
  undergraduate Venture Partners across 40+ North American campuses; sources
  early-stage founders across MIT and the wider Cambridge/Boston ecosystem and
  provides diligence support to the HQ investment team
- Orbit Ambassador & Student Board of Advisors, Martin Trust Center for MIT
  Entrepreneurship, Class of 2030 (Aug 2026–present)
- DESY Delegate & Research Intern, DESY / Weizmann Institute of Science
  (Dec 2024–Sep 2025) — selected as 1 of 3 students in Israel
- CS Instructor, MEET (Middle East Entrepreneurs of Tomorrow) (Jul 2025–present)
  — taught 120 binational students across Y2 and Y3; co-designed the first
  fundamental redesign of MEET's Y2 curriculum since 2015
- ML Intern, BetterMind Labs (Jul 2025–present) — Advanced Track, top 9 of
  ~1,100 applicants
- Team Lead, Shaman — 1st Place, HUJI AI Hackathon 2025
- Selected for Sharpies Elite Tech Talent Cohort, May 2025 (declined to lead PVL
  development at the Technion)

## Education

- **Massachusetts Institute of Technology** (Fall 2026–2030) — B.S. in Computer
  Science, Economics, and Data Science (Course 6-14)
- **Hebrew University Secondary School (Leyada)** (2019–2025) — top 0.1%
  national rank, 118.1/100 Technion weighted Bagrut average
- **Weizmann Institute of Science** — dual enrollment physics (2022–2025)

## Technical

| Area | Tools |
| --- | --- |
| Languages | Python, JavaScript/TypeScript, Java, SQL, HTML/CSS |
| Frontend | React, React Native, Next.js, Vite, Tailwind, Android Studio |
| Backend & Data | FastAPI, Flask, Node.js, Firebase, Supabase, PostgreSQL, MongoDB, SQLite |
| DevOps | Docker, Kubernetes, ArgoCD, Rancher, Nginx, Caddy, Cloudflare, Vercel, Sentry |
| ML | HuggingFace (embeddings, transformers), PyTorch, S4PRED, TANGO |

## Site map

| Path | What's there |
| --- | --- |
| `/dashboard` | Profile, numbers, CV — the front door |
| `/cv` | Current CV, permanent URL, always redirects to the live PDF |
| `/ventures` | Case files with evidence |
| `/story` | Long-form narrative |
| `/atlas` | Full timeline |
| `/honors` | Recognition and selection |
| `/about` | Background |
| `/contact` | Contact |

---

Every number here is taken from the CV at `/cv` and is intended to be verifiable
through the linked repositories and sites. If a figure disagrees with the PDF at
`/cv`, the PDF is authoritative. Last updated 2026-09-23.
