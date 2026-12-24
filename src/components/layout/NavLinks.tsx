"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { NavLink, CSSVars } from "@/types";
import { SERVICE_MENU_ITEMS } from "@/data/navigation";
import ServiceMenu from "./ServiceMenu";
import { ICON_BY_LABEL, ICON_FILLED_BY_LABEL } from "./navIcons";
import { useDismiss } from "@/hooks/useDismiss";

interface NavLinksProps {
  links: NavLink[];
  /** page the link list belongs to; without it the home page's "#home" is current */
  currentHref?: string;
}

export default function NavLinks({ links, currentHref }: NavLinksProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLLIElement>(null);
  const [sheetOpen, setSheetOpen] = useState(false); // mobile bottom sheet
  const [menuOpen, setMenuOpen] = useState(false); // desktop dropdown
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [pending, setPending] = useState<string | null>(null); // tab the pill is sliding to before the page changes
  const placed = useRef(false); // pill already positioned once on this page
  const rectRef = useRef(""); // last position the pill was sent to

  /* close the sheet on Escape or when the viewport grows to desktop */
  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setSheetOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setSheetOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [sheetOpen]);

  /* desktop dropdown */
  useDismiss(menuOpen, closeMenu);

  /* desktop: hide nav on scroll down, show it on a small scroll up
     (the CSS for this only applies at >= 768px) */
  useEffect(() => {
    const root = document.documentElement;
    let lastY = window.scrollY;
    let ticking = false;
    const TOP_ZONE = 80; // always visible near the top
    const DELTA = 6; // ignore tiny jitters

    const update = () => {
      const y = Math.max(window.scrollY, 0);
      if (y < TOP_ZONE) {
        root.classList.remove("nav-hidden");
      } else if (y - lastY > DELTA) {
        root.classList.add("nav-hidden"); // scrolling down
      } else if (lastY - y > DELTA) {
        root.classList.remove("nav-hidden"); // scrolling up
      } else {
        ticking = false;
        return;
      }
      lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      root.classList.remove("nav-hidden");
    };
  }, []);

  /* lets CSS restyle the nav while the sheet is open
     (the sheet itself is sized purely by CSS from --nav-w / --nav-bottom) */
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("svc-sheet-open", sheetOpen);
    return () => root.classList.remove("svc-sheet-open");
  }, [sheetOpen]);

  /* mobile bar: black pill follows the current tab.
     First paint = straight onto the tab (no slide); later changes slide. */
  useEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    if (!list || !pill) return;

    const current = () =>
      list.querySelector<HTMLElement>(".nav__link.is-current");
    const keyOf = (el: HTMLElement) =>
      `${el.offsetLeft},${el.offsetTop},${el.offsetWidth},${el.offsetHeight}`;
    const place = (el: HTMLElement) => {
      rectRef.current = keyOf(el);
      pill.style.width = `${el.offsetWidth}px`;
      pill.style.height = `${el.offsetHeight}px`;
      pill.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
    };

    const cur = current();
    if (!cur) {
      list.removeAttribute("data-ready");
      return;
    }

    if (!placed.current) {
      pill.style.transition = "none";
      place(cur);
      list.setAttribute("data-ready", "");
      void pill.offsetWidth; // force reflow
      pill.style.transition = "";
      placed.current = true;
    } else {
      place(cur); // slides (CSS transition)
    }

    /* resize / late font load: re-align without sliding, only if it really moved */
    let alive = true;
    const remeasure = () => {
      const c = current();
      if (!alive || !c || keyOf(c) === rectRef.current) return;
      pill.style.transition = "none";
      place(c);
      void pill.offsetWidth;
      pill.style.transition = "";
    };
    window.addEventListener("resize", remeasure);
    document.fonts?.ready.then(remeasure);
    return () => {
      alive = false;
      window.removeEventListener("resize", remeasure);
    };
  }, [currentHref, sheetOpen, pending]);

  /* Back button restoring the page from cache: reset the pill */
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        setPending(null);
        setSheetOpen(false);
      }
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  /* true when the click opens a different page (not a new tab / same page) */
  const isPageChange = (e: React.MouseEvent, href: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return false;
    const url = new URL(href, window.location.href);
    return (
      url.origin === window.location.origin &&
      url.pathname !== window.location.pathname
    );
  };

  /* mobile: slide the pill to the tapped tab first, then open the page.
     The new page already draws the pill on that tab, so it moves only once. */
  const slideThenGo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!isPageChange(e, href)) return false;
    if (!window.matchMedia("(max-width: 767px)").matches) return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return false;
    e.preventDefault();
    setPending(href);
    const url = new URL(href, window.location.href).href;
    window.setTimeout(() => window.location.assign(url), 260);
    return true;
  };

  return (
    <>
      <ul className="nav__links" ref={listRef}>
        <li className="nav__pill" ref={pillRef} aria-hidden="true" />
        {links.map(({ label, href, active }) => {
          const iconSrc = ICON_BY_LABEL[label];
          const isService = label === "Service";
          const isPageCurrent = href === (currentHref ?? "#home");
          /* while the services sheet is open, the black pill moves to Service */
          const isCurrent = sheetOpen
            ? isService
            : pending
              ? href === pending
              : isPageCurrent;
          return (
            <li
              key={label}
              className={
                isService
                  ? `has-svc-menu${menuOpen ? " is-open" : ""}`
                  : undefined
              }
            >
              <a
                className={`nav__link${active ? " nav__link--active" : ""}${
                  isCurrent ? " is-current" : ""
                }`}
                href={href}
                aria-current={isPageCurrent ? "true" : undefined}
                {...(isService
                  ? {
                      "aria-haspopup": "true" as const,
                      "aria-expanded": sheetOpen || menuOpen,
                      onClick: (e: React.MouseEvent) => {
                        /* never navigate: mobile opens the bottom sheet,
                           desktop toggles the dropdown */
                        e.preventDefault();
                        if (window.matchMedia("(max-width: 767px)").matches) {
                          setSheetOpen((o) => !o);
                        } else {
                          setMenuOpen((o) => !o);
                        }
                      },
                    }
                  : {
                      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                        setMenuOpen(false);
                        if (!slideThenGo(e, href)) setSheetOpen(false);
                      },
                    })}
              >
                {iconSrc ? (
                  <span
                    className="nav__icon"
                    aria-hidden="true"
                    style={
                      {
                        "--icon": `url(${iconSrc})`,
                        "--icon-filled": ICON_FILLED_BY_LABEL[label],
                      } as CSSVars
                    }
                  />
                ) : null}
                <span>{label}</span>
              </a>
              {isService ? <ServiceMenu /> : null}
            </li>
          );
        })}
      </ul>
      {mounted
        ? createPortal(
            <div
              className={`svc-sheet${sheetOpen ? " is-open" : ""}`}
              aria-hidden={!sheetOpen}
            >
              <div
                className="svc-sheet__backdrop"
                onClick={() => setSheetOpen(false)}
              />
              <div
                className="svc-sheet__card"
                role="dialog"
                aria-label="Services"
              >
                {SERVICE_MENU_ITEMS.map(({ label, href, icon }) => (
                  <a
                    key={href}
                    className="svc-sheet__item"
                    href={href}
                    tabIndex={sheetOpen ? 0 : -1}
                    onClick={(e) => {
                      /* leaving the page: keep the sheet and pill as they are,
                         the next page opens with the pill already on Service */
                      if (!isPageChange(e, href)) setSheetOpen(false);
                    }}
                  >
                    <img src={icon} alt="" width={15} height={15} />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
