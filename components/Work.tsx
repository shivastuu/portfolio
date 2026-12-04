"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { gsap, useGSAP, MOTION, whenNear } from "../lib/gsap";
import { projects } from "../lib/content";
import Cover from "./Covers";

const pad = (n: number) => String(n).padStart(2, "0");

// Full-height colour panels. Each one sticks and the next slides over it while the one underneath sinks back
// (desktop and phones); inside, every mock element drifts at its own depth.
export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, (_ctx, contextSafe) => {
        const timers: number[] = [];
        const setupPanel = contextSafe!((p: HTMLElement, next: HTMLElement | undefined) => {
          p.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
            const d = Number(el.dataset.depth);
            // Drift scales with the cover, so small phone covers don't push the mock out of frame.
            const c = p.querySelector<HTMLElement>(".panel__cover")!;
            gsap.fromTo(el, { y: () => 0.11 * d * c.offsetHeight }, { y: () => -0.06 * d * c.offsetHeight, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "top top", scrub: true, invalidateOnRefresh: true } });
          });
          gsap.from(p.querySelector(".panel__no span"), { yPercent: 100, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: p, start: "top 60%" } });
          gsap.from(p.querySelectorAll(".panel__text > *"), { y: 30, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.06, scrollTrigger: { trigger: p, start: "top 55%" } });
          if (next)
            gsap.to(p.querySelector(".panel__link"), {
              scale: 0.9,
              "--dim": 0.55,
              ease: "none",
              scrollTrigger: { trigger: next, start: "top bottom", end: "top 64px", scrub: true },
            });
        });
        const stop = whenNear(
          root.current!,
          contextSafe!(() => {
            gsap.from(".work__title .line > span", { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".work__head", start: "top 75%" } });
            // One panel per task, so setting up all five never blocks the page for long (this runs at load on phones).
            const panels = gsap.utils.toArray<HTMLElement>(".panel");
            panels.forEach((p, i) => timers.push(window.setTimeout(() => setupPanel(p, panels[i + 1]), i * 40)));
          }),
        );
        return () => {
          stop();
          timers.forEach(clearTimeout);
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="work" id="work">
      <div className="work__head">
        <p className="mono"><span className="idx">[ 03 ]</span><span data-cipher>Selected work</span></p>
        <h2 className="work__title">
          <span className="line">
            <span>Selected</span>
          </span>
          <span className="line">
            <span>
              work <sup>[{pad(projects.length)}]</sup>
            </span>
          </span>
        </h2>
        <p className="work__intro">
          Fintech, design systems and AI security. Every panel opens the full case study: the problem, what I built, the hard part and the result.
        </p>
      </div>

      <ol className="panels">
        {projects.map((p, i) => (
          <li key={p.slug} className="panel" style={{ "--c": p.color, "--on": p.on } as CSSProperties}>
            <Link href={`/work/${p.slug}`} className="panel__link" data-cursor="View case">
              <div className="panel__cover">
                <Cover slug={p.slug} />
              </div>
              <div className="panel__info">
                <p className="panel__no">
                  <span>{pad(i + 1)}</span>
                </p>
                <div className="panel__text">
                  <p className="mono">{p.kind}</p>
                  <h3 className="panel__title">{p.title}</h3>
                  <p className="panel__big">{p.big}</p>
                  <p className="mono panel__cap">{p.caption}</p>
                  <ul className="panel__points">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <ul className="tags">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <span className="panel__cta mono">View case study ↗</span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
