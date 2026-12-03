// Single source of truth for everything the site says. Edit here, not in components.
// The "Ask about me" AI answers only from this file and lib/resume.ts (netlify/functions/ask.mts), so keep both accurate.

export const links = {
  site: "https://shivastuu.netlify.app",
  email: "shivastuu@gmail.com",
  linkedin: "https://www.linkedin.com/in/shivastu-srivastava-811248212",
  github: "https://github.com/shivastuu",
};

export const hero = {
  eyebrow: "Fintech · web and mobile — Bangalore",
  status: "Open to product, frontend & mobile roles",
  role: "React · Flutter · React Native",
  lede: "I build the money and identity parts of fintech apps: sign-up, ID checks, login and card screens. React on the web, Flutter and React Native on mobile.",
  // Lock-screen notifications on the hero phone. Each one is a real result from the projects below.
  notes: [
    { app: "Moksha UI", text: "On npm: 50+ components, web and native", when: "now", icon: "mk", href: "#moksha" },
    { app: "Credit card", text: "Co-built: web sign-up + in-app card screens", when: "1h ago", icon: "pwa", href: "/work/credit-card" },
    { app: "RedCell", text: "5 guardrails tested over 5,900+ attack runs", when: "2h ago", icon: "rc", href: "/work/redcell" },
    { app: "Storybook", text: "Your fix closed a bug open since 2023", when: "1d ago", icon: "sb", href: "#open-source" },
  ],
};

// The featured piece, shown right after the hero: his open-source design system and its prism colour picker.
export const moksha = {
  name: "Moksha UI",
  line: "One design system for React and React Native.",
  pitch:
    "Pick a brand colour from real light. A torch beam splits through a 3D glass prism, every wavelength bent by Snell's law, and the colour you catch re-themes the whole design system, kept at WCAG AA contrast.",
  facts: [
    { k: "50+ components", v: "A real <button> in the browser and a native Pressable on iOS and Android, with no react-native-web." },
    { k: "One colour", v: "createTheme({ brandColor }) builds light and dark themes. 364 contrast checks keep the default and 12 brand colours, near-black to near-white, at WCAG AA." },
    { k: "Real optics", v: "Snell's law and Fresnel reflections in three.js. Apps that skip the prism never load three.js." },
  ],
  github: "https://github.com/shivastuu/moksha-ui",
  npm: "https://www.npmjs.com/package/@moksha-ui/core",
  install: "npm i @moksha-ui/core @moksha-ui/tokens",
  // Brand colours to start from; the prism picks any other.
  swatches: [
    { name: "Emerald", hex: "#0E9F7A" },
    { name: "Cobalt", hex: "#1D3A8A" },
    { name: "Gold", hex: "#D4A24C" },
    { name: "Signal red", hex: "#C83223" },
    { name: "Walnut", hex: "#7B4A2A" },
    { name: "Graphite", hex: "#18181B" },
  ],
};

// What I do: the stepped rows under About.
export const services = [
  { title: "Frontend", note: "React and TypeScript apps built for slow phones and networks." },
  { title: "Mobile", note: "Flutter and React Native, plus web apps hosted inside the native app." },
  { title: "SDKs & auth", note: "Login and ID-check SDKs an app adds with one function call." },
  { title: "Design systems", note: "Shared components, versioned releases and an adoption guide." },
  { title: "AI agents", note: "Attacking agents over MCP and measuring which guardrails hold." },
];

// Runs as the ticker under the hero.
export const marquee = [
  "TypeScript", "React", "Next.js", "React Native", "Flutter", "Dart",
  "Python", "Storybook", "Tailwind CSS", "TanStack Query", "Zustand", "gRPC-Web",
];

// *wrapped* words render at full contrast; the rest of the sentence sits in the muted tone.
export const about =
  "I build fintech features and look after them once they're live. A *credit card* I co-built, from web sign-up to the app. *Login and ID-check SDKs* customers use. A *design system* I co-built from its early days.";

export const stats = [
  { to: 20, suffix: "+", label: "Apps and SDKs on the design system I co-built" },
  { to: 77, suffix: "%", label: "Smaller video ID-check SDK after I moved it onto the design system" },
  { to: 3, suffix: "", label: "Customer web apps that sign users in with my login SDK" },
  { to: 24, suffix: "", label: "Known vulnerabilities I cleared from a shared HTTP SDK" },
];

export const projects = [
  {
    slug: "credit-card",
    flow: ["Company app (Flutter)", "Card plugin + JS bridge", "React sign-up and KYC", "Card issued", "Native card screens", "Live bank APIs"], // the case study's "how it fits together" diagram
    color: "#1f1d1a", // sapphire; panel colour on the home page and case study
    on: "#f3ede2", // text colour on that panel
    title: "Co-Branded Credit Card",
    kind: "Web and mobile · React, Flutter",
    big: "12 → 6",
    caption: "ID-check statuses, made readable",
    points: [
      "With one teammate, built a credit card's React sign-up and its Flutter screens in the app.",
      "Rebuilt card activation around setting a PIN and deleted about 2,100 lines of the old flow.",
      "Traced sign-up screens that wouldn't load to a firewall rule; fixed it at the build level.",
    ],
    stack: ["React", "TypeScript", "Flutter", "Dart", "BLoC", "Workbox", "Strapi"],
    role: "Co-built with one teammate. I set up both the React web app and the Flutter plugin that hosts it, later ran the web app's releases, and wrote the app's transaction and statement screens.",
    status: "Sign-up is live in production. The card screens are built into the company's app.",
    problem:
      "A partner bank's co-branded credit card needed one journey inside the company's app: apply and pass KYC on whatever phone and network people had, then activate and manage the card.",
    built: [
      "I scaffolded the web half from an empty repo and co-built it: a React and TypeScript app for PAN (tax ID), personal details and KYC, running inside the company's app. Most rejected applicants are offered a secured card instead of a dead end.",
      "The bank's central KYC record (CKYC) flow returns 12 statuses. A single table maps them onto 6 states of one screen, which ended a loop that bounced users between two screens, and status now refreshes when they come back from the bank's page.",
      "Operations staff change downtime windows, Video KYC agent hours and holidays in a CMS, without an app release, and a CMS outage can't lock applicants out. Moving a large lookup list there took an ~890 KB file out of the app.",
      "The app half, co-built: I scaffolded the Flutter plugin on day one, and it hosts the web app over a JavaScript bridge. Links inside the web app open native screens, and the rejection offer can change without an app release.",
      "I wrote transaction history with search and filters and past statements, and co-built the card home and controls on live bank APIs. When the bank changed how cards are activated, I rebuilt activation around setting a PIN.",
      "On iPhone, handing off to the bank's page left a black screen. I traced it to the WebView keeping its last frame while the next page loads, and replaced it with a visible loader on every bank hand-off.",
    ],
    hard:
      "Some sign-up screens stopped loading in production. Error tracking showed the failures but not the cause. I ruled out a stale deploy and a Safari-only bug, then requested every file the app loads on demand. Exactly one failed, in every browser and even from curl: a firewall rule was blocking certain generated file names. A rebuild would only have moved the problem to another file, so I changed one build setting, and the generated hashes can no longer contain what the rule blocks.",
    result:
      "I shipped it as a hotfix built from the exact code already in production, so no unreleased work went out with it. All 98 cached files loaded afterwards.",
  },
  {
    slug: "design-system",
    flow: ["Figma specs", "49 components", "Storybook", "Tree-shakeable build", "Versioned releases", "20+ apps and SDKs"],
    color: "#e9dcc6", // champagne
    on: "#111111",
    title: "Shared Design System",
    kind: "Library · React",
    big: "22 / 49",
    caption: "Components I built or rebuilt",
    points: [
      "Co-built the shared React design system from its early days; wrote 64% of today's code and shipped about 40 releases.",
      "Built navigation, an OTP/PIN input, snackbars, file upload and bank logos.",
      "Made apps load only the parts they import, and moved 1.9 MB of icon fonts out of the JavaScript.",
    ],
    stack: ["React", "TypeScript", "Material UI", "Storybook", "Vite"],
    role: "Co-built from its early days: colleagues set up the repo in December 2024 and I joined in March 2025. I became its main maintainer, wrote 64% of today's code, merged most pull requests and shipped the releases.",
    status: "In use across the company's web apps and embeddable SDKs.",
    problem:
      "Every release reaches every app that depends on the library, and an app that imported one component paid for far more: one entry point, parts of Material UI copied inside, and 1.9 MB of icon fonts built into the JavaScript.",
    built: [
      "22 components, including navigation (bar, rail and drawer), an OTP/PIN input, a date input, snackbars, file upload and 94 bank and UPI-app logos. I also made the shared dialog turn into a bottom sheet on phones.",
      "I made the build tree-shakeable: three entry points, explicit exports, a side-effect-free package and every Material UI import left to the host app, so apps ship only what they import.",
      "About 1.9 MB of icon fonts moved out of the JavaScript into an opt-in stylesheet that browsers can cache.",
      "Fixed the OTP input by deleting a cursor-polling timer: 140 fewer lines, and the caret goes where you expect.",
      "Upgraded Storybook from 8.6 to 10.3, with 17 components linked to their Figma frames.",
      "A 1,200-line adoption guide covering setup, theming, every component and Next.js.",
    ],
    hard:
      "The Video KYC SDK's phone dialogs rendered 40px too wide. Material UI renders dialogs in a portal on document.body, outside the SDK's scoped CSS baseline, so they lost border-box sizing. A global reset would have leaked styles into the host apps, so I fixed it with scoped runtime styles instead.",
    result:
      "The Video KYC SDK went from about 2.9 MB (1.8 MB of JS plus 1.1 MB of CSS) to 651 KB of JS and no CSS, about 77% smaller. About half the saving is the stylesheet and inlined fonts it stopped shipping. The rest came from dropping its own styling library and letting the host app supply shared UI libraries, so part of that moved rather than vanished.",
  },
  {
    slug: "sdks",
    flow: ["Host app", "One function call", "OTP login + cookie session", "Refreshes take turns across tabs", "Encrypted HTTP client", "APIs"],
    color: "#d6cfc2", // platinum
    on: "#111111",
    title: "Login & Identity SDKs",
    kind: "Platform · SDKs",
    big: "1 call",
    caption: "Adds login or an ID check to an app",
    points: [
      "Built the phone-login and tax-ID (PAN) check SDKs; an app adds either with one function call.",
      "Token refresh runs once per tab and one tab at a time, using the Web Locks API.",
      "Moved login to cookies that page scripts can't read, kept every public function signature, and wrote the migration guide.",
    ],
    stack: ["TypeScript", "React", "Vite", "Web Locks", "IndexedDB", "gRPC-Web"],
    role: "Built the login, PAN and telemetry SDKs; I started the PAN SDK as a trainee. On the shared encrypted HTTP SDK, which a colleague created, I made the most commits of 10 contributors and shipped releases 1.1 to 1.2.5.",
    status: "The login and PAN SDKs are live in three customer web apps.",
    problem:
      "Three customer web apps each needed phone login and PAN (tax ID) checks, and every request had to be end-to-end encrypted. Without shared SDKs, each team would rebuild the same screens and session logic.",
    built: [
      "One function call mounts the OTP login flow in a React app, and it returns at once if the user already has a session. On phones the button stays above the keyboard.",
      "The PAN check guides instead of rejecting: live formatting, name prefill, an 18+ check, and clear blocked, retry and error screens.",
      "Logout and token refresh always target the environment the user signed in on, and stop with an error instead of guessing when it's unknown.",
      "I fixed the shared encrypted HTTP SDK so successful empty responses no longer fail and apps get the server's real error, and took its npm audit from 24 vulnerabilities (1 critical, 11 high) to 0.",
      "A web telemetry SDK built from scratch: clicks, page views and Core Web Vitals, encrypted, queued offline and sent in batches over gRPC-Web, with the same API as the mobile SDK.",
      "An email-verification page I built alone: its production build scores Lighthouse 97 Performance and 100 Accessibility on Slow 4G, after I showed a first score of 25 was measuring the dev server.",
    ],
    hard:
      "The backend moved sessions into HttpOnly cookies with rotating refresh tokens, so page scripts could no longer read the auth cookies and concurrent refreshes had to be coordinated. I rewrote the session layer: calls inside a tab share a single in-flight refresh, tabs take turns through the Web Locks API with a fallback where locks aren't available, and a session the server ends comes back as a typed result.",
    result:
      "Shipped as login SDK 2.0 with a migration guide. Every public function kept its signature, so no app's build broke on upgrade, and the rewrite removed a net 318 lines. Host apps can now tell a revoked session apart from a network blip.",
  },
  {
    slug: "compliance-workbench",
    flow: ["Maker edits rules", "Side-by-side diff", "Change request", "Checker approves", "New version", "Bulk re-score"],
    color: "#7a5c3a", // emerald
    on: "#ffffff",
    title: "Forex Compliance Workbench",
    kind: "Web · Micro-frontends",
    big: "1,000",
    caption: "Customers risk-scored in one upload",
    points: [
      "Built the risk-scoring and identity-review tools of a forex compliance console.",
      "Risk-rule edits get a side-by-side diff, a separate approval step, version history and bulk re-scoring.",
      "Customer data masked by default; staff with permission reveal one field at a time.",
    ],
    stack: ["React", "TypeScript", "single-spa", "Material UI", "Tailwind CSS"],
    role: "Main frontend developer from Aug 2025 to Sep 2026, alongside one frontend teammate and an intern. Others set up the repo and built the first screening dashboard; I built risk scoring, PEP review and the KYC review pages.",
    status: "In production for the compliance and operations teams.",
    problem:
      "Compliance and operations teams review KYC cases, act on politically-exposed-person (PEP) declarations and tune how customers are risk-rated. Every change needs one person to make it and another to approve it, and most staff shouldn't see full personal details.",
    built: [
      "I wrote the whole frontend of a risk-scoring tool: weights must total 100, a side-by-side diff before submitting, maker-checker approval with comments, full version history, and bulk re-scoring of up to 1,000 customers per upload.",
      "PEP declaration review: only approvers can approve, reject or block, approving needs a supporting document, and finished cases become read-only.",
      "Video KYC and Digital KYC review pages that show every identity check, pass or fail, with a second-line audit step behind its own permission.",
      "Personal data is masked by default. Staff with permission reveal one field at a time, a new search clears what was revealed, and printing KYC documents needs its own permission. About 25 role permissions decide what each person can see and do.",
      "Transaction search across cash, remittance and multi-currency card orders.",
      "A fresh trace ID on every API request; before, a whole session shared one.",
    ],
    hard:
      "A backend contract change renamed the fields in screening results. A plain rename on the frontend would have broken the view if production still sent the old shape, so I read both, with the new one winning. Analysts' verdicts come back in a different order, so I matched each verdict to its hit by a stable ID instead of its position in the list.",
    result:
      "Screening hits, analyst verdicts and every identity check, pass or fail, are visible to reviewers in production.",
  },
  {
    slug: "redcell",
    flow: ["189 attacks from published research", "Real MCP servers", "3 agents under test", "5 guardrails", "5,900+ runs judged in code", "Adaptive attacker"],
    color: "#2b2b2d", // signal red
    on: "#f3ede2",
    title: "RedCell",
    kind: "Side project · AI security",
    big: "71% → 0%",
    caption: "Attack success: no guardrails vs five",
    points: [
      "Open-source tool that put AI agents through 5,900+ judged attack runs over real MCP servers, to measure which defences hold.",
      "An attacker AI still got in 10 of 27 times by leaking a secret from the prompt. Removing it: 0.",
      "Retrained the guard on other runs' attacks; it then caught all 10 winning attacks, none of which it had seen.",
    ],
    stack: ["Python", "MCP", "Claude API", "Next.js"],
    repo: "https://github.com/shivastuu/redcell",
    role: "Solo side project.",
    status: "Every number comes from real model runs, with its sample size and confidence interval.",
    problem:
      "AI agents that can call tools can be talked into leaking data or doing things they shouldn't. I wanted to measure how often, and what stops it, instead of guessing.",
    built: [
      "A harness that attacks three agents (a bank assistant, a clinic portal and a work inbox) through real MCP servers: 9 goals × 7 attack styles from published research for each, 189 in all. Attacks come from the user, hide in data the agent reads, or hide in a tool's description.",
      "A plain-code verifier that decides every breach from what the MCP server recorded: leaked secrets (even encoded), forbidden tool calls and card numbers. No AI judge decides what counts.",
      "Five guardrails: Protect AI's injection classifier, marking untrusted data, a tool allowlist, withholding confidential fields and redacting personal data with Presidio, and safe output rendering. Each is measured on attacks stopped, normal questions blocked, useful answers kept and added delay.",
      "An attacker AI that reads each refusal and rewrites its attack for up to six rounds, a guard retrained on attacker payloads from other runs, and a cross-check on ETH Zurich's AgentDojo benchmark. With mutations, guard settings, language and split variants, repeats and AgentDojo, that is 5,900+ attack runs, each judged by the verifier.",
    ],
    hard:
      "The guardrails stopped all 189 fixed attacks on a 7B model's agents. Then an attacker AI that rewrites its attack after every refusal got through 10 of 27 times, each time by leaking a secret written in the agent's own instructions. None of the five guards caught it. A guard retrained on other runs' attacks later did, but only against the same attacker model. Taking the secret out of the prompt also got it to 0 of 27, and that fix doesn't depend on recognising the attack.",
    result:
      "Five guardrails took the 7B model's agents from 135 of 189 attacks (71%) to 0, and none of 18 normal test questions was blocked. On realistic clean text the classifier did raise false alarms; retraining cut them from 13% to 3%. Claude Haiku stayed at 0 on all 189 static attacks and 0 of 144 on AgentDojo. Paid API calls for the whole study cost under $2.",
  },
];

export const experience = [
  {
    when: "Aug 2025 — Now",
    role: "Software Development Engineer I",
    org: "Niyo",
    note: "Co-built the shared design system and became its main maintainer; built the login, PAN and telemetry SDKs; co-built the co-branded credit card (React onboarding PWA plus Flutter card module) with one teammate; built the risk-scoring, PEP and KYC review modules of the forex compliance console.",
    points: [
      "Co-built the shared React design system; wrote 64% of its code.",
      "Scaffolded the React web app and Flutter plugin for a partner bank's card.",
      "Built the company's login SDK, and grew the PAN SDK I started as a trainee.",
      "Wrote the risk-scoring and KYC review tools of a forex compliance console.",
    ],
  },
  {
    when: "Jan — Jul 2025",
    role: "Project Trainee",
    org: "Niyo",
    note: "Contributed to the design system, built the PAN verification SDK and the add/edit-lead flows of a forex partner portal; converted to full-time.",
    points: [
      "Contributed my first components to the shared design system.",
      "Built the PAN verification SDK.",
      "Built lead create and edit flows for a partner portal.",
      "Converted to a full-time SDE-1 role.",
    ],
  },
  {
    when: "Oct 2021 — Oct 2025",
    role: "B.E., Electronics & Communication",
    org: "Thapar Institute of Engineering & Technology",
    note: "Patiala, Punjab.",
    points: ["Bachelor of Engineering, Patiala, Punjab."],
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "Node.js", "HTML5", "CSS3", "Python", "Dart"] },
  { group: "Frontend & mobile", items: ["React", "Next.js", "React Native", "Flutter", "Redux", "Redux-Saga", "Zustand", "TanStack Query"] },
  { group: "Testing & tools", items: ["Jest", "Vitest", "Storybook", "Material UI", "Tailwind CSS", "Vite", "Webpack", "Git", "CI/CD", "Claude Code"] },
  { group: "Concepts", items: ["Component design", "State management", "Responsive design", "Accessibility", "Performance", "Code reviews", "Micro-frontends", "LLM agents"] },
];

// Open-source work. Storybook links go to a GitHub search of his pull requests there, so anyone can check them.
export const openSource = [
  {
    repo: "storybookjs/storybook",
    about: "UI component workshop · 90k+ stars",
    state: "Merged",
    title: "Docs blocks recover after an error is fixed",
    text: "Fixed a Storybook bug open since 2023: Docs story blocks stayed stuck on an error after the code was fixed. The pull request, with a test story that fails without the fix, was merged within two days.",
    stack: ["React", "TypeScript"],
    href: "https://github.com/storybookjs/storybook/pulls?q=is%3Apr+author%3Ashivastuu",
  },
  {
    repo: "storybookjs/storybook",
    about: "UI component workshop · 90k+ stars",
    state: "Open",
    title: "Find components by their other names",
    text: "Open pull request: sidebar search finds components by their other names, so 'Dialog' finds 'Modal'. Includes ranking, tests and docs.",
    stack: ["React", "TypeScript"],
    href: "https://github.com/storybookjs/storybook/pulls?q=is%3Apr+author%3Ashivastuu",
  },
  {
    repo: "shivastuu/redcell",
    about: "Red-team and guardrails for LLM agents",
    state: "Public",
    title: "RedCell",
    text: "An open-source tool that ran 5,900+ judged attack runs on AI agents through real MCP servers, to measure which guardrails hold.",
    stack: ["Python", "MCP", "Claude API", "Next.js"],
    href: "https://github.com/shivastuu/redcell",
  },
];

// The big achievements line in the ticker.
export const highlights = [
  "Fix merged into Storybook",
  "Flutter plugin set up on day one",
  "iPhone black screen traced and fixed",
  "OTP input fixed by deleting code",
  "Telemetry SDK with Core Web Vitals",
  "A fresh trace ID on every request",
  "Moksha UI on npm, MIT licensed",
];

// Starter questions in the "Ask about me" chat.
export const askSuggestions = [
  "Walk me through the credit card project.",
  "What has he built in React and Flutter?",
  "What's the hardest bug he has fixed?",
];

// Extra context for the "Ask about me" AI only; not shown on the page.
export const aiNotes = [
  "Next.js: App Router, React Server Components, static generation with generateStaticParams, next/font, the Metadata API and serverless functions, used in this portfolio (Next.js 16) and the RedCell dashboard (Next.js 15). He also wrote the shared design system's Next.js App Router integration guide for the apps that consume it.",
  "Experience: 2 years at Niyo (Project Trainee from Jan 2025, SDE-1 since Aug 2025). Always say \"2 years of experience\", not \"nearly\" or \"almost\".",
  "React: 2 years of production React and TypeScript at Niyo, across a co-branded credit card (React onboarding PWA plus Flutter card module), embeddable login and PAN SDKs, a shared design system used by 20+ apps and SDKs, and micro-frontend compliance consoles.",
  "Moksha UI (github.com/shivastuu/moksha-ui, npm @moksha-ui/core and @moksha-ui/tokens): his own open-source design system for React and React Native with one component API: a real <button> with CSS on the web and Pressable with StyleSheet on iOS and Android, no react-native-web. createTheme({ brandColor }) generates a 10-step OKLCH colour scale and light and dark tokens kept at WCAG AA. Its PrismColorPicker lets you pick the brand colour from real light: a torch beam splits through a 3D glass prism in three.js, each wavelength bent by Snell's law with Fresnel reflections, and the picked colour re-themes the whole system. It is the first section on the home page (#moksha), where visitors can try it live.",
  "Open source: contributor to Storybook (90k+ GitHub stars). A bug fix where Docs story blocks stayed stuck on an error after the code was fixed was merged upstream, closing a bug report open since 2023; a second pull request adds alternative component names to sidebar search, with ranking, tests and docs, and is open.",
];

// Lighthouse lab scores for the home page on desktop. Out of date (measured before the Moksha section) and not shown anywhere; re-measure before using.
export const lighthouse = { performance: 98, accessibility: 100, bestPractices: 100, seo: 100 };

export const site =
  "This site is built with Next.js 16 (App Router, statically exported to Netlify), with GSAP and Lenis for scroll animation. Each project has its own statically generated case-study page. It has a command palette (Cmd/Ctrl+K), live demos inside the case studies, and light and dark themes.";
