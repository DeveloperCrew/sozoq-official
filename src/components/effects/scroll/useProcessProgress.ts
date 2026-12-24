"use client";

import { useEffect } from "react";

/* ===================== 2) scroll-linked process line ===================== */

/* Desktop: one red line from icon 1 to icon 3. --p (0..1) is how much of it is
   drawn; icon 2 / icon 3 light up (class is-lit-2 / is-lit-3 on the list) when
   the line reaches their left edge.
   Mobile: a short vertical red line in the gap above step 2 and above step 3
   (--p2 / --p3), then that icon lights up. */
export function useProcessProgress() {
  useEffect(() => {
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;

      /* ---------- desktop ---------- */
      document.querySelectorAll<HTMLElement>(".dh-steps").forEach((steps) => {
        if (!steps.getClientRects().length) return; // hidden (mobile layout)
        const icons = steps.querySelectorAll<HTMLElement>(".dh-step__icon");
        if (icons.length < 3) return;
        const first = icons[0].getBoundingClientRect();
        const last = icons[icons.length - 1].getBoundingClientRect();

        const p = reduce ? 1 : clamp((vh * 0.8 - first.top) / (vh * 0.45));
        steps.style.setProperty("--p", p.toFixed(3));

        // where the red line ends right now (x position on screen)
        const start = first.right;
        const end = last.left + last.width / 2;
        const x = start + p * (end - start);
        icons.forEach((icon, i) => {
          if (i === 0) return;
          steps.classList.toggle(
            `is-lit-${i + 1}`,
            x >= icon.getBoundingClientRect().left,
          );
        });
      });

      /* ---------- mobile ---------- */
      document.querySelectorAll<HTMLElement>(".mh-steps").forEach((steps) => {
        if (!steps.getClientRects().length) return; // hidden (desktop layout)
        const icons = steps.querySelectorAll<HTMLElement>(".mh-step__icon");
        icons.forEach((icon, i) => {
          if (i === 0) return;
          const top = icon.getBoundingClientRect().top;
          const p = reduce ? 1 : clamp((vh * 0.8 - top) / (vh * 0.2));
          steps.style.setProperty(`--p${i + 1}`, p.toFixed(3));
          steps.classList.toggle(`is-lit-${i + 1}`, p >= 0.98);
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
  }, []);
}
