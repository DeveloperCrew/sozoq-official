"use client";

import { useEffect } from "react";

/**
 * Plays /sound/click.mp3 when a button is clicked (not in the nav bar).
 * Add data-no-sound to any element (or a parent) to silence it.
 */
const SELECTOR =
  'button, [role="button"], .dh-cta, .mh-cta, .mh-wa, .mh-fwa, .nf__btn, .contact__btn-wrap a';
const SRC = "/sounds/click.mp3"; // must match the folder: public/sound/click.mp3
const POOL_SIZE = 4; // lets fast repeated clicks overlap
const VOLUME = 0.6; // 0 to 1

export default function ClickSound() {
  useEffect(() => {
    const pool = Array.from({ length: POOL_SIZE }, () => {
      const a = new Audio(SRC);
      a.preload = "auto";
      a.volume = VOLUME;
      return a;
    });
    let i = 0;

    const play = () => {
      const a = pool[i];
      i = (i + 1) % POOL_SIZE;
      a.currentTime = 0;
      void a.play().catch(() => {});
    };

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.(SELECTOR);
      if (!el) return;
      if (el.closest("[data-no-sound]")) return;
      if (el.closest("nav, header")) return; // no sound in the navigation bar
      if (
        (el as HTMLButtonElement).disabled ||
        el.getAttribute("aria-disabled") === "true"
      )
        return;
      play();
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
