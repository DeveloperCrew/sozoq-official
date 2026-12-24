"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* ============ 3) service detail pages: grey -> black process progress ============ */

/* --p (0..1) is how much of the connecting line is drawn. Each circle turns
   black (class "is-lit") once the line reaches its centre. */
export function useServiceFlowProgress() {
  const pathname = usePathname();

  useEffect(() => {
    const flows = Array.from(
      document.querySelectorAll<HTMLElement>(".sd-flow"),
    );
    if (!flows.length) return;

    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const maxScroll = document.documentElement.scrollHeight - vh;
      const leftToScroll = Math.max(0, maxScroll - window.scrollY);
      const atBottom = leftToScroll < 4;

      flows.forEach((flow) => {
        if (!flow.getClientRects().length) return; // hidden desktop/mobile copy
        const line = flow.querySelector<HTMLElement>(".sd-flow__line");
        const dots = Array.from(
          flow.querySelectorAll<HTMLElement>(".sd-step__dot"),
        );
        if (!line || dots.length < 2) return;

        const top = dots[0].getBoundingClientRect().top;

        /* where the dots will be when the page is scrolled to the very bottom */
        const finalTop = top - leftToScroll;

        /* start drawing when the dots reach 85% of the screen height;
           shorter distance on mobile = faster fill */
        const startTop = vh * 0.85;
        const span = vh * (window.innerWidth < 768 ? 0.22 : 0.4);

        /* finish at (start - span), but never below the lowest spot the dots
           can actually reach, so the line always completes before the page ends */
        const endTop = Math.max(startTop - span, finalTop + 40);
        const range = Math.max(startTop - endTop, 40);

        const p = reduce || atBottom ? 1 : clamp((startTop - top) / range);
        flow.style.setProperty("--p", p.toFixed(3));

        const lr = line.getBoundingClientRect();
        const x = lr.left + p * lr.width;
        dots.forEach((dot, i) => {
          const r = dot.getBoundingClientRect();
          const lit =
            p > 0 && (i === 0 || p >= 0.999 || x >= r.left + r.width / 2 - 1);
          dot.classList.toggle("is-lit", lit);
        });
      });
    };

    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [pathname]);
}
