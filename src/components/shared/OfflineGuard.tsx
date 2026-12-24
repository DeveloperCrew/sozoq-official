"use client";
import { useEffect } from "react";

/* While the browser is offline, any click sends the visitor to the offline page.
   The current URL is saved so the page can bring them back when they reconnect. */
export default function OfflineGuard() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navigator.onLine) return;
      e.preventDefault();
      e.stopPropagation();
      try {
        sessionStorage.setItem("sozoq:return", location.href);
      } catch {}
      location.assign("/offline.html");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
