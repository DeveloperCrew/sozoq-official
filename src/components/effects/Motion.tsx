"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const RISE = ".dh-proj__card, .mh-proj__card, .case-fig, .dh-svc, .ct-card";
const TILT = ".dh-proj__card, .dh-svc";
const MAGNET = ".dh-cta, .dh-proj__link";

/* Extra motion layered on top of ScrollEffects. Visual only. */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const off: (() => void)[] = [];

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          e.target.animate(
            [{ opacity: 0, translate: "0 60px", scale: "0.94" }, { opacity: 1, translate: "0 0", scale: "1" }],
            { duration: 800, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
          );
        }),
      { threshold: 0.05 },
    );
    document.querySelectorAll(RISE).forEach((el) => io.observe(el));

    const follow = (selector: string, move: (el: HTMLElement, x: number, y: number) => void, reset: (el: HTMLElement) => void) => {
      if (!window.matchMedia("(pointer: fine)").matches) return;
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          move(el, (e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
        };
        const onLeave = () => reset(el);
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        off.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
          reset(el);
        });
      });
    };
    follow(TILT, (el, x, y) => (el.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`), (el) => (el.style.transform = ""));
    follow(MAGNET, (el, x, y) => (el.style.translate = `${x * 10}px ${y * 8}px`), (el) => (el.style.translate = ""));

    return () => {
      io.disconnect();
      off.forEach((f) => f());
    };
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}
