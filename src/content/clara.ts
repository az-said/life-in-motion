/**
 * Clara — the case-study page's single source of truth.
 *
 * Every figure here traces to the CV ledger entry for clara-gateway. The two
 * LOC figures count hand-written lines only; the repository also carries
 * generated code that is deliberately excluded from the count. The only
 * public link for this project is github.com/az-said/clara-gateway.
 */

export const CLARA = {
  name: "Clara",
  period: "Oct — Nov 2026",
  repoUrl: "https://github.com/az-said/clara-gateway",
  partner: {
    name: "Vipul Divyanshu",
    url: "https://github.com/vipuldivyanshu92",
  },

  /** One line under the title. If it wraps past two on mobile, it is too long. */
  lead: "A trust gateway between a company's employees and the consumer AI agents they already use. The agent works on a synthetic persona; real values exist at exactly one step.",

  seoDescription:
    "Clara: a trust gateway between enterprise employees and consumer AI agents. Synthetic personas, a masked browser boundary, final-step injection of real values. Five Go gRPC services and a Rust masking engine, co-built with Vipul Divyanshu.",

  problem: [
    "An employee who hands a task to a consumer AI agent hands it their identity with it. The agent types their real name, real card and real phone number into every page it touches, and it believes whatever those pages tell it. One planted instruction on one site, and the identity walks out.",
    "A CISO today has two answers, both bad. Block consumer agents at DNS, and usage moves to personal phones where no policy reaches it. Allow them, and employee identity rides along on every errand. Clara is the third answer: broker the agents instead of blocking them.",
  ],

  how: "The agent never holds anything worth stealing. It signs in, browses and fills forms as a synthetic persona inside a controlled Chromium browser, and the persona's values are swapped for real identity, credentials and payment only at the final, policy-approved step. Masked to the agent, verified to the merchant.",

  demo: {
    gif: "/images/venture/clara/demo.gif",
    width: 1512,
    height: 805,
    caption:
      "The same booking, run twice. Left: no gateway, the planted injection walks off with 7 real profile fields. Right: the attacker catches a decoy.",
    story: [
      "The demo is one self-contained Go binary: a fixture airline with a prompt-injection page planted in the flow, run twice side by side.",
      "Without Clara, the injection exfiltrates 7 real profile fields. With Clara, the agent only ever held a decoy persona, so the attacker's form catches the decoy and 0 real identity fields, while the real booking still completes with real values injected only at the final step.",
      "Every value in the demo is a generated canary. No real PII exists anywhere in the repository or its history.",
    ],
  },

  /** Hard facts only. No adjectives. */
  build: [
    "5 gRPC services in Go: gateway, router, vault, policy, and a browser worker that projects a masked DOM",
    "A Rust masking engine for detection, tokenization, DLP and normalization; also builds to WebAssembly",
    "One execution boundary where persona values become real ones, and nowhere else",
    "Signed, tamper-evident audit chain with crypto-shred",
    "Egress DLP with keyed digests; PII classification that fails closed",
    "One-time virtual cards; Web Bot Auth / RFC 9421 signed agent identity, aligned with Visa TAP and Mastercard Agent Pay",
    "CI on every push: race-enabled Go tests, Rust tests, proto lint and breaking-change gates, and a canary gate that fails the build if a seeded synthetic identity appears in agent-bound traffic",
    "13,291 lines of Go and 4,913 of Rust, hand-written; 39 architecture decision records; a written threat model and SOC 2 control mapping",
  ],

  status:
    "The venture is on hold. The build is finished, public, and green in CI.",
} as const;
