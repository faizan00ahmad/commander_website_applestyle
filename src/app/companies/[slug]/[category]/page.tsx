import Link from "next/link";
import { notFound } from "next/navigation";
import { companies } from "@/content/data";
import type { Metadata } from "next";

const validCategories: Record<string, { label: string; slug: string }[]> = {
  gharbeen: [
    { label: "Insecticides", slug: "insecticides" },
    { label: "Fungicides", slug: "fungicides" },
    { label: "Herbicides", slug: "herbicides" },
  ],
  "mak-ag": [
    { label: "Crop Protection", slug: "crop-protection" },
    { label: "Growth Enhancers", slug: "growth-enhancers" },
    { label: "Soil Solutions", slug: "soil-solutions" },
  ],
};

export function generateStaticParams() {
  const params: { slug: string; category: string }[] = [];
  for (const [slug, cats] of Object.entries(validCategories)) {
    for (const cat of cats) {
      params.push({ slug, category: cat.slug });
    }
  }
  return params;
}

export function generateMetadata({ params }: { params: { slug: string; category: string } }): Metadata {
  const co = companies.find((c) => c.slug === params.slug);
  const cats = validCategories[params.slug];
  const cat = cats?.find((c) => c.slug === params.category);
  return {
    title: co && cat ? `${cat.label} - ${co.short} | Commander Group` : "Coming Soon | Commander Group",
  };
}

export default function CategoryPage({ params }: { params: { slug: string; category: string } }) {
  const co = companies.find((c) => c.slug === params.slug);
  const cats = validCategories[params.slug];
  const cat = cats?.find((c) => c.slug === params.category);

  if (!co || !cat) return notFound();

  return (
    <main>
      <section className="coming-soon-hero">
        <div className="coming-soon-inner">
          <span className="coming-soon-badge">{co.short}</span>
          <h1>{cat.label}</h1>
          <p className="coming-soon-label">Coming Soon</p>
          <p className="coming-soon-desc">
            We&apos;re working on bringing you detailed information about our {cat.label.toLowerCase()} product line. Stay tuned for updates.
          </p>
          <div className="coming-soon-actions">
            <Link href={`/companies/${co.slug}`} className="btn btn-primary">
              Back to {co.short}
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
