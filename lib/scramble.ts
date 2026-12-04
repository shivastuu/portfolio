const HEX = "0123456789abcdef";

// Decrypts an element's text from hex, left to right and easing out (the cipher look from the ciphertext branch).
// Glyphs flip at most 16 times a second. Screen readers get the real words throughout (an aria-hidden span shows the
// glyphs, an .sr-only copy holds the text), and the element ends as its own plain text, as no-JS visitors see it.
export function scramble(el: HTMLElement, duration = 900) {
  if (el.dataset.ciphering) return;
  el.dataset.ciphering = "1";
  const text = el.dataset.text ?? (el.dataset.text = el.textContent ?? "");
  const fx = document.createElement("span");
  fx.setAttribute("aria-hidden", "true");
  const real = document.createElement("span");
  real.className = "sr-only";
  real.textContent = text;
  el.replaceChildren(fx, real);
  const start = performance.now();
  let last = -1;
  const step = (now: number) => {
    const p = Math.min((now - start) / duration, 1);
    const tick = Math.floor((now - start) / 62.5);
    if (tick !== last) {
      last = tick;
      const front = (1 - (1 - p) ** 3) * text.length; // fast at first, settling at the end
      fx.textContent = [...text].map((c, i) => (c === " " || i < front ? c : HEX[(Math.random() * 16) | 0])).join("");
    }
    if (p < 1) return void requestAnimationFrame(step);
    el.textContent = text;
    delete el.dataset.ciphering;
  };
  requestAnimationFrame(step);
}
