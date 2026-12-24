import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ServiceDetail from "@/components/services/ServiceDetail";
import { CASE_NAV_LINKS } from "@/data/navigation";
import { SERVICE_PAGES } from "@/data/servicePages";
import "@/styles/service-detail.css";

type Params = Promise<{ slug: string }>;

const findPage = (slug: string) => SERVICE_PAGES.find((p) => p.slug === slug);

export const dynamicParams = false; // any other slug is a 404

export function generateStaticParams() {
  return SERVICE_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const data = findPage((await params).slug);
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `/services/${data.slug}` },
  };
}

/* /services/<slug> – opened from its card on the home page */
export default async function ServicePage({ params }: { params: Params }) {
  const data = findPage((await params).slug);
  if (!data) notFound();

  return (
    <main
      className="page page--case page--sd"
      data-name={`Service – ${data.eyebrow.name}`}
    >
      <Header
        navLinks={CASE_NAV_LINKS}
        homeHref="/"
        currentHref="/#service"
        variant="back"
        backHref="/#service"
        backLabel="Back to Service"
      />
      <ServiceDetail data={data} />
      <Footer />
    </main>
  );
}
