// Text of his resume (Shivastu_Shrivastava_Main.pdf) for the "Ask about me" AI. The PDF itself isn't published on the site,
// and the phone number is left out on purpose. Update this whenever the PDF changes.
export const resume = `Shivastu Shrivastava. shivastuu@gmail.com | LinkedIn | GitHub | Portfolio | Bangalore, India

Summary
Software Engineer with 2 years at Niyo, an Indian fintech, building React, TypeScript and Flutter apps for cards, KYC and login. Co-built a credit card's sign-up and app; maintain a design system used by 20+ apps.

Experience
Niyo – Indian Fintech: Cards, Forex and Partner-Bank Products, Bangalore, India
Software Development Engineer I (SDE-1), Aug 2025 – Present
Project Trainee, Jan 2025 – Jul 2025

Co-Branded Credit Card (Web Sign-up + Flutter App) | React, TypeScript, Flutter, Dart, BLoC, Strapi
- Scaffolded the React onboarding PWA and the Flutter plugin that hosts it; co-built both with a teammate.
- Turned 12 CKYC statuses into 6 clear UI states with one truth table, ending a screen-bounce loop.
- Built in-app bill payment (BBPS); an unclear result shows "in process" so users don't pay twice.
- Wrote the 9-state bill-due banner and all 12 plugin unit tests, fixing a state that could never show.
- Built transactions and statements on live bank APIs; rebuilt card activation around PIN setup.
- Turned the rejection screen into a secured-card offer, and fixed tab lag by scoping BLoC rebuilds.
- Moved downtime notices and Video KYC hours into a CMS, so ops change them with no app release.
- Root-caused a production outage: a firewall rule blocked generated JS file names; fixed at build level.

Design System | React, TypeScript, Material UI, Storybook, Vite
- Co-built the company's React design system from its early days and became its main maintainer: wrote 64% of its code and 22 of 49 components, and shipped about 40 releases to 20+ apps and SDKs.
- Made it tree-shakeable; moving the Video KYC SDK onto it cut that SDK by 77% (2.9 MB to 651 KB).
- Moved 1.9 MB of icon fonts out of the JavaScript bundle into an opt-in stylesheet that browsers cache.

Authentication, KYC and Platform SDKs | React, TypeScript, Axios, WebCrypto, Web Locks API, gRPC-Web
- Built embeddable OTP login and PAN SDKs that mount with one call and run in 3 customer web apps.
- Shipped login SDK 2.0: HttpOnly cookies, single-flight refresh across tabs (Web Locks), no API changes.
- Co-maintained the E2E-encrypted HTTP SDK behind 20+ apps; added cookie sessions and 304 caching.
- Built a telemetry SDK from scratch (Core Web Vitals, encrypted, offline queue, batched over gRPC-Web) and an email-verification page scoring Lighthouse 97 / 100 accessibility on Slow 4G.

Forex Compliance Console (main frontend developer, 14 months) | React, TypeScript, single-spa
- Built risk scoring with maker-checker approval, version history and bulk re-scoring of 1,000 customers.
- Built PEP and KYC review screens with PII masked by default and per-field reveal behind role permissions.
- Restructured the API layer into domain services with shared auth and request tracing.

React Native App | React Native, Expo, TypeScript, TanStack Query, Zustand, Reanimated
- Built a CMS-driven homepage (12 section types) with a location-based layout and an offline fallback.
- Built debit card controls (lock, block, ATM, online and tap-and-pay limits) with OTP-verified changes.

Open Source and Projects
Storybook (open-source UI component workshop, 90k+ GitHub stars) | React, TypeScript, Vitest
- Fixed a Docs bug open since 2023; merged upstream within two days, with a regression story.
Moksha UI – Design System for React and React Native | TypeScript, React Native, three.js
- On npm (MIT): 50+ components, one API on web and native, about 700 tests, WCAG AA themes.
RedCell – Red-Team and Guardrails for LLM Agents | Python, MCP, Claude API
- Built an open-source harness that ran 5,900+ judged attack runs on 3 LLM agents via real MCP servers.
- Five guardrails cut attack success from 71% to 0% (135 of 189), blocking no normal questions; an adaptive attacker still got in 10 of 27 times via a system-prompt secret, and removing it took that to 0.

Technical Skills
Languages: TypeScript, JavaScript (ES6+), Node.js, HTML5, CSS3, Python, Dart
Frontend & Mobile: React, Next.js, React Native, Flutter, Redux, Redux-Saga, Zustand, TanStack Query, BLoC
Testing & Tools: Jest, Vitest, Storybook, Material UI, Tailwind CSS, Vite, Webpack, Sentry, Git, CI/CD
Concepts: REST APIs, Web Performance, Core Web Vitals, Accessibility, Design Systems, Micro-Frontends, PWAs

Education
Thapar Institute of Engineering and Technology, Patiala, Punjab
Bachelor of Engineering (B.E.) in Electronics and Communication Engineering, Oct 2021 – Oct 2025`;
