"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  BLOCK_SELECTORS,
  BOX_SELECTORS,
  LINE_SELECTORS,
  MASK_SELECTORS,
  SELECTORS,
} from "./revealSelectors";

/* ============================ 1) text reveal ============================ */

/* split an element's text into words (links, icons and counters stay intact).
   every word / icon gets class "rv-ch" and an index in --i */
function splitWords(el: HTMLElement, mask: boolean): number {
  let i = 0;
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child instanceof Text) {
        const text = child.textContent ?? "";
        if (!text.trim()) return;
        const frag = document.createDocumentFragment();
        text.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
            return;
          }
          const word = document.createElement("span");
          if (mask) {
            // outer span = the mask, inner span = the word that slides up
            word.className = "rv-w rv-mask";
            const inner = document.createElement("span");
            inner.className = "rv-ch";
            inner.style.setProperty("--i", String(i++));
            inner.textContent = part;
            word.appendChild(inner);
          } else {
            word.className = "rv-w rv-ch";
            word.style.setProperty("--i", String(i++));
            word.textContent = part;
          }
          frag.appendChild(word);
        });
        child.replaceWith(frag);
      } else if (child instanceof HTMLElement || child instanceof SVGElement) {
        const tag = child.tagName.toUpperCase();
        if (tag === "IMG" || tag === "SVG") {
          child.classList.add("rv-ch"); // icons animate as one piece
          child.style.setProperty("--i", String(i++));
        } else if (tag !== "BR") {
          walk(child);
        }
      }
    });
  };
  walk(el);
  return i;
}

/* line mode: give every word the index of the LINE it sits on,
   so all words of one line share the same delay */
function assignLines(el: HTMLElement) {
  let line = -1;
  let lastTop: number | null = null;
  el.querySelectorAll<HTMLElement>(".rv-ch").forEach((u) => {
    const top = u.offsetTop;
    if (lastTop === null || Math.abs(top - lastTop) > 4) {
      line++;
      lastTop = top;
    }
    u.style.setProperty("--i", String(line));
  });
}

/* paragraphs + boxes: animated from JS (no CSS needed).
   hidden state = inline style, reveal = Web Animations API */
function hideBlock(el: HTMLElement, dist: number) {
  el.style.opacity = "0";
  el.style.translate = `0 ${dist}px`;
}
function playBlock(el: HTMLElement, step: number) {
  const box = el.hasAttribute("data-reveal-box");
  const dist = box ? 36 : 24;
  el.style.removeProperty("opacity");
  el.style.removeProperty("translate");
  if (!el.animate) return;
  el.animate(
    [
      { opacity: 0, translate: `0 ${dist}px` },
      { opacity: 1, translate: "0 0" },
    ],
    {
      duration: box ? 900 : 800,
      // paragraphs wait 250ms extra, boxes use a wider gap between each other
      delay: box ? step * 160 : 250 + step * 80,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "backwards",
    },
  );
}

export function useTextReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTORS));
    let pending = els.slice();
    let raf = 0;
    const originals = new Map<HTMLElement, string>();
    const lineEls: HTMLElement[] = [];

    // reveal everything whose top edge is inside the viewport
    const check = () => {
      raf = 0;
      const limit = window.innerHeight * 0.92;
      // at the very bottom of the page, reveal everything left (footer bar)
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let n = 0;
      pending = pending.filter((el) => {
        const r = el.getBoundingClientRect();
        if ((r.top < limit || atBottom) && r.bottom > 0) {
          const step = Math.min(n++, 6);
          el.style.setProperty("--base", `${step * 80}ms`);
          el.setAttribute("data-reveal", "in");
          if (
            el.hasAttribute("data-reveal-block") ||
            el.hasAttribute("data-reveal-box")
          ) {
            playBlock(el, step);
          }
          return false;
        }
        return true;
      });
      if (!pending.length) stop();
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    const stop = () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };

    // 1) split text and hide everything not yet revealed
    els.forEach((el) => {
      if (getComputedStyle(el).display === "inline") {
        el.style.display = "inline-block";
      }
      if (el.matches(BOX_SELECTORS)) {
        // whole container: animated by CSS only, text inside is not split
        el.setAttribute("data-reveal-box", "");
        hideBlock(el, 36);
        el.setAttribute("data-reveal", "out");
        return;
      }
      if (el.matches(BLOCK_SELECTORS)) {
        // body paragraph: animate the whole block, no splitting
        el.setAttribute("data-reveal-block", "");
        hideBlock(el, 24);
        el.setAttribute("data-reveal", "out");
        return;
      }
      if (el.matches(LINE_SELECTORS)) {
        // line by line: words share the delay of the line they sit on
        originals.set(el, el.innerHTML);
        splitWords(el, false);
        lineEls.push(el);
        el.style.setProperty("--d", "450ms"); // gap between lines
        assignLines(el);
        el.setAttribute("data-reveal", "out");
        return;
      }
      originals.set(el, el.innerHTML);
      const isMask = el.matches(MASK_SELECTORS);
      const count = splitWords(el, isMask);
      // headings / labels: one step per WORD (long ones squeezed to ~1s)
      const step = isMask ? 110 : 90;
      el.style.setProperty(
        "--d",
        `${Math.min(step, 1000 / Math.max(count, 1))}ms`,
      );
      el.setAttribute("data-reveal", "out");
    });

    // line breaks change on resize / when fonts finish loading: recompute
    let relayoutTimer: ReturnType<typeof setTimeout> | undefined;
    const relayout = () => {
      clearTimeout(relayoutTimer);
      relayoutTimer = setTimeout(() => lineEls.forEach(assignLines), 120);
    };
    window.addEventListener("resize", relayout);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(relayout);
    }

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);

    // 2) next frames: reveal what is already on screen (hero etc.)
    //    two frames so the "out" state is painted first and the transition runs
    requestAnimationFrame(() => requestAnimationFrame(check));

    // safety net: never leave text hidden for more than 4s while in view
    const t = setTimeout(check, 4000);

    return () => {
      clearTimeout(t);
      clearTimeout(relayoutTimer);
      window.removeEventListener("resize", relayout);
      cancelAnimationFrame(raf);
      stop();
      els.forEach((el) => {
        el.removeAttribute("data-reveal");
        el.removeAttribute("data-reveal-block");
        el.removeAttribute("data-reveal-box");
        el.style.removeProperty("opacity");
        el.style.removeProperty("translate");
        el.style.removeProperty("--base");
        el.style.removeProperty("--d");
        const html = originals.get(el);
        if (html !== undefined) el.innerHTML = html;
      });
    };
  }, [pathname]);
}
