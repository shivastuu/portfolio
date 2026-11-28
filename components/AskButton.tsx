"use client";

// "Ask AI" in the header: opens the chat (components/Ask.tsx). It used to float bottom-right, where Netlify's
// badge and the case-study art covered it.
export default function AskButton() {
  return (
    <button type="button" className="ai-btn" onClick={() => dispatchEvent(new Event("ask:open"))} aria-haspopup="dialog" aria-controls="ask">
      <svg className="ai-btn__star" viewBox="0 0 24 24" aria-hidden>
        <defs>
          <linearGradient id="ai-btn-star" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5b8cff" />
            <stop offset="0.55" stopColor="#a374ff" />
            <stop offset="1" stopColor="#ff74b6" />
          </linearGradient>
        </defs>
        <path fill="url(#ai-btn-star)" d="M12 2C12.8 7.6 16.4 11.2 22 12C16.4 12.8 12.8 16.4 12 22C11.2 16.4 7.6 12.8 2 12C7.6 11.2 11.2 7.6 12 2Z" />
      </svg>
      <span>Ask AI</span>
    </button>
  );
}
