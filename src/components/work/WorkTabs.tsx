"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LIVE_SITES } from "@/data/live";
import "@/styles/work-live.css";

const TABS = [
  { id: "cases", label: "Case studies" },
  { id: "live", label: "Live websites" },
] as const;
type Tab = (typeof TABS)[number]["id"];

/* the previewed sites may run and submit forms, but cannot redirect our page */
const SANDBOX =
  "allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox";

export default function WorkTabs({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<Tab>("cases");

  useEffect(() => {
    if (window.location.hash === "#live") setTab("live");
  }, []);

  return (
    <div className="wt">
      <div className="wt-tabs" role="group" aria-label="Work view">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className="wt-tab"
            aria-pressed={tab === t.id}
            onClick={() => setTab(t.id)}
          >
            {t.id === "live" && <span className="wt-dot" aria-hidden="true" />}
            {t.label}
          </button>
        ))}
      </div>

      <div hidden={tab !== "cases"}>{children}</div>
      {tab === "live" && <LiveGrid />}
    </div>
  );
}

type Site = (typeof LIVE_SITES)[number];

function LiveGrid() {
  const [open, setOpen] = useState<Site | null>(null);
  const [phone, setPhone] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  return (
    <div className="wl">
      <h2 className="wl-title">Live and clickable.</h2>
      <p className="wl-lead">Real websites we designed and built. Pick one and try it.</p>

      <ul className="wl-grid">
        {LIVE_SITES.map((s, i) => (
          <li key={s.url} className="wl-card" style={{ animationDelay: `${i * 110}ms` }}>
            <div className="wl-thumb" aria-hidden="true">
              {"poster" in s ? (
                <img src={s.poster} alt="" />
              ) : (
                <iframe
                  src={s.url}
                  title=""
                  tabIndex={-1}
                  loading="lazy"
                  scrolling="no"
                  sandbox={SANDBOX}
                />
              )}
            </div>
            <h3>{s.name}</h3>
            <p className="wl-kind">{s.kind}</p>
            <p className="wl-desc">{s.desc}</p>
            <div className="wl-actions">
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                Visit site
              </a>
              {!("poster" in s) && (
                <button
                  type="button"
                  onClick={() => {
                    setPhone(window.innerWidth < 768);
                    setOpen(s);
                  }}
                >
                  Preview
                </button>
              )}
            </div>
            <a className="wl-start" href="/contact">
              Start a project like this →
            </a>
          </li>
        ))}
      </ul>

      {open && (
        <dialog ref={dialog} className="wl-modal" onClose={() => setOpen(null)}>
          <div className="wl-bar">
            <strong>{open.name}</strong>
            <button type="button" aria-pressed={!phone} onClick={() => setPhone(false)}>
              Desktop
            </button>
            <button type="button" aria-pressed={phone} onClick={() => setPhone(true)}>
              Phone
            </button>
            <button type="button" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
          <iframe
            className={phone ? "is-phone" : ""}
            src={open.url}
            title={`${open.name} live website`}
            sandbox={SANDBOX}
          />
        </dialog>
      )}
    </div>
  );
}
