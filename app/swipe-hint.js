"use client";

import { useEffect, useRef, useState } from "react";

// A wordless cue for phones: a hand slides up and the next card lifts with it.
// It fades at the first swipe, then stops once the current lift has finished,
// so the card never jumps under the reader's finger.
export default function SwipeHint() {
  const [state, setState] = useState("showing");
  const swiped = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 24) return;
      swiped.current = true;
      setState((s) => (s === "showing" ? "leaving" : s));
      window.removeEventListener("scroll", onScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`hint hint-${state}`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        onAnimationIteration={() => swiped.current && setState("done")}
      >
        <path d="M9 11.5V4.75a1.75 1.75 0 0 1 3.5 0V10l5.1 1.05a2.4 2.4 0 0 1 1.9 2.65l-.6 4.6A4.2 4.2 0 0 1 14.7 22h-2.2a4.6 4.6 0 0 1-3.5-1.6l-4.1-4.9a1.6 1.6 0 0 1 2.3-2.2L9 14.8Z" />
      </svg>
    </div>
  );
}
