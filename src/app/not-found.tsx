import type { Metadata } from "next";
import "@/styles/not-found.css";

export const metadata: Metadata = {
  title: "Page not found – Sozoq",
  description: "The page you’re looking for doesn’t exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="nf" data-name="404">
      <div className="nf__stage">
        <p className="nf__404" aria-hidden="true">
          404
        </p>
        <div className="nf__cat">
          <img
            src="/assets/images/cat-404.webp"
            alt=""
            width={266}
            height={321}
          />
        </div>
        <h1 className="nf__title">Page not found</h1>
      </div>

      <a className="nf__btn" href="/">
        <span className="nf__btn-ridge" style={{ left: 6 }} />
        <span className="nf__btn-ridge" style={{ left: 11 }} />
        <span className="nf__btn-ridge" style={{ left: 16 }} />
        <span className="nf__btn-ridge" style={{ left: 21 }} />
        <span className="nf__btn-well">Go home</span>
      </a>
    </main>
  );
}
