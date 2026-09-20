"use client";

import { useEffect, useState } from "react";

// The single recurring brand signature: a fine red thread that runs down
// the edge of the viewport, growing with scroll progress — a literal,
// restrained expression of "AGM Red as the signature thread running
// through the experience" (see brand brief, Section 29).
export default function SignatureThread() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const max = scrollHeight - clientHeight;
      setProgress(max > 0 ? scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[45] w-[3px] h-full bg-agm-grey-light/20 hidden md:block"
    >
      <div
        className="w-full bg-agm-red transition-[height] duration-150 ease-out"
        style={{ height: `${progress * 100}%` }}
      />
    </div>
  );
}
