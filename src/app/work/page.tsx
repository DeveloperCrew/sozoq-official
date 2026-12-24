import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProjectList from "@/components/work/ProjectList";
import WorkTabs from "@/components/work/WorkTabs";
import { Timeline } from "@/components/work/Timeline";
import { INNER_NAV_LINKS } from "@/data/navigation";
import { WORK_PAGE } from "@/data/work";

/* /work – Figma 3979:6342 (1440px). Static route: it wins over /work/[slug]. */
export const metadata: Metadata = {
  title: WORK_PAGE.metaTitle,
  description: WORK_PAGE.metaDescription,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main className="page page--case page--work" data-name="Work">
      <Header
        navLinks={INNER_NAV_LINKS}
        homeHref="/"
        currentHref="/work"
        variant="back"
      />

      <section className="work work--page work--new" id="work">
        <h1 className="sr-only">Our work</h1>
        <WorkTabs>
          <ProjectList />
        </WorkTabs>
        <Timeline />
      </section>

      <Footer />
    </main>
  );
}
