"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

// First home visit of a session: a fold line draws down the page, the name slides in from both sides
// while a counter runs, then the page parts along the fold once the Moksha prism is ready (1.9 s to about 5 s),
// and fires "intro:done".
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const html = document.documentElement;
      const done = () => {
        html.classList.remove("is-loading");
        try {
          sessionStorage.setItem("intro", "1");
        } catch {}
        // Fired outside GSAP's callback scope, so listeners query the whole page rather than this component.
        setTimeout(() => dispatchEvent(new Event("intro:done")));
      };
      if (!html.classList.contains("is-loading")) return;
      const count = root.current!.querySelector(".pre__count")!;
      const n = { v: 0 };
      const show = () => void (count.textContent = String(Math.round(n.v)).padStart(3, "0"));
      gsap
        .timeline()
        .to(".pre__fold", { scaleY: 1, duration: 0.45, ease: "power3.inOut" })
        .from(".pre__name--a", { xPercent: -60, autoAlpha: 0, duration: 0.75, ease: "expo.out" }, 0.15)
        .from(".pre__name--b", { xPercent: 60, autoAlpha: 0, duration: 0.75, ease: "expo.out" }, 0.15)
        .to(n, { v: 90, duration: 0.85, ease: "power2.inOut", onUpdate: show }, 0)
        .to(n, { v: 99, duration: 4, ease: "power1.out", onUpdate: show }, 0.85);
      const part = contextSafe!(() =>
        gsap
          .timeline({ onComplete: done })
          .to(n, { v: 100, duration: 0.2, overwrite: true, onUpdate: show })
          .to(".pre__fold, .pre__count, .pre__meta", { autoAlpha: 0, duration: 0.25 }, 0.15)
          .to(".pre__half--l", { xPercent: -100, duration: 0.75, ease: "expo.inOut" }, 0.2)
          .to(".pre__half--r", { xPercent: 100, duration: 0.75, ease: "expo.inOut" }, 0.2),
      );
      // Hold at 9x until the Moksha prism (mounted behind this screen by Moksha.tsx) has drawn: it adds its canvas
      // in the same synchronous effect that builds the scene and compiles the shaders, so once the canvas exists the
      // long task is over. Capped at 4 s for no WebGL or a slow network; never less than the 0.9 s intro.
      const start = performance.now();
      const poll = setInterval(() => {
        const waited = performance.now() - start;
        if (waited < 900 || (waited < 4000 && !document.querySelector(".mk__stage canvas"))) return;
        clearInterval(poll);
        part();
      }, 100);
      return () => clearInterval(poll);
    },
    { scope: root },
  );

  return (
    <div ref={root} className="pre" aria-hidden>
      <div className="pre__half pre__half--l">
        <span className="pre__name pre__name--a">Shivastu</span>
      </div>
      <div className="pre__half pre__half--r">
        <span className="pre__name pre__name--b">Shrivastava</span>
      </div>
      <i className="pre__fold" />
      <span className="pre__meta mono">Software engineer — portfolio</span>
      <span className="pre__count mono">000</span>
    </div>
  );
}
