import { asset } from "@/lib/asset";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import CatalogueSection from "@/components/CatalogueSection";
import { companies } from "@/content/data";
import { gharbeenProducts, gharbeenCategories } from "@/content/gharbeen-products";
import type { Metadata } from "next";

export function generateStaticParams() {
  return [{ slug: "gharbeen" }, { slug: "mak-ag" }];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (params.slug === "mak-ag") return { title: "Product Catalogue — Coming Soon | MAK AG | Commander Group" };
  if (params.slug !== "gharbeen") return { title: "Not Found" };
  return { title: "Product Catalogue | Gharbeen | Commander Group" };
}

export default function CataloguePage({ params }: { params: { slug: string } }) {
  if (params.slug === "mak-ag") {
    const co = companies.find((c) => c.slug === "mak-ag");
    return (
      <>
        <section className="coming-soon-hero">
          <div className="container" style={{ textAlign: "center", padding: "120px 24px 80px" }}>
            <Reveal>
              {co?.logo && (
                <div style={{ marginBottom: 24 }}>
                  <img src={asset(co.logo)} alt="MAK AG" style={{ height: 48, width: "auto" }} />
                </div>
              )}
              <p className="intro-eyebrow" style={{ color: "var(--text-secondary)" }}>MAK AG · Product Catalogue</p>
              <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 16 }}>Coming Soon</h1>
              <p style={{ fontSize: 18, color: "var(--text-secondary)", maxWidth: 520, margin: "0 auto 32px" }}>
                Our full product catalogue is currently being prepared. Check back soon for updates.
              </p>
              <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                <Link href="/companies/mak-ag" className="btn btn-primary">Back to MAK AG</Link>
                <Link href="/contact" className="btn btn-secondary">Contact Us</Link>
              </div>
            </Reveal>
          </div>
        </section>
      </>
    );
  }

  if (params.slug !== "gharbeen") return notFound();
  const co = companies.find((c) => c.slug === "gharbeen")!;

  return (
    <>
      <section className="inner-hero inner-hero--short">
        <div className="inner-hero-bg">
          <img src={asset(co.cover)} alt="Gharbeen Product Catalogue" />
          <div className="inner-hero-overlay" />
        </div>
        <div className="container inner-hero-content">
          <Reveal>
            {co.logo && (
              <div className="co-hero-logo">
                <img src={asset(co.logo)} alt="Gharbeen logo" />
              </div>
            )}
            <p className="intro-eyebrow" style={{ color: "rgba(255,255,255,0.6)" }}>Gharbeen · Product Catalogue</p>
            <h1>Full Product Catalogue</h1>
            <p>{gharbeenProducts.length} products across {gharbeenCategories.filter(cat => gharbeenProducts.some(p => p.category === cat)).length} categories.</p>
          </Reveal>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <Reveal>
            <div style={{ marginBottom: 32 }}>
              <Link href="/companies/gharbeen" className="catalogue-back">&larr; Back to Gharbeen</Link>
            </div>
          </Reveal>

          <CatalogueSection />
        </div>
      </section>

      <section className="card-section" style={{ textAlign: "center", background: "var(--bg-alt)" }}>
        <div className="container">
          <Reveal>
            <p className="intro-eyebrow">Explore More</p>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 38px)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 12 }}>Back to Gharbeen</h2>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/companies/gharbeen" className="btn btn-primary">Gharbeen Overview</Link>
              <Link href="/contact" className="btn btn-secondary">Contact Us</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
