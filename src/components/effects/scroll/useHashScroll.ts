"use client";

import { useEffect } from "react";

/* /#service etc.: the home page has a mobile and a desktop copy of some ids.
   The browser jumps to the first one, which is the hidden copy on desktop,
   so it never scrolls. Scroll to the visible copy instead. */
export function useHashScroll() {
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = Array.from(
        document.querySelectorAll<HTMLElement>(`[id="${id}"]`),
      ).find((e) => e.getClientRects().length > 0);
      el?.scrollIntoView();
    };
    const t = window.setTimeout(go, 100);
    window.addEventListener("hashchange", go);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", go);
    };
  }, []);
}
