import { asset } from "@/lib/asset";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ProductCTA from "@/components/ProductCTA";
import { gharbeenProducts, productUrlSlug, findProductByUrlSlug } from "@/content/gharbeen-products";
import { companies } from "@/content/data";
import type { Metadata } from "next";

const makAgCategories = [
  { label: "Fungicide", slug: "fungicide" },
  { label: "Herbicide", slug: "herbicide" },
  { label: "Insecticide", slug: "insecticide" },
  { label: "Crop Nutrition", slug: "crop-nutrition" },
  { label: "Soil Conditioner", slug: "soil-conditioner" },
];

export function generateStaticParams() {
  const gharbeenParams = gharbeenProducts.map((p) => ({
    slug: "gharbeen",
    productSlug: productUrlSlug(p),
  }));
  const makAgParams = makAgCategories.map((c) => ({
    slug: "mak-ag",
    productSlug: c.slug,
  }));
  return [...gharbeenParams, ...makAgParams];
}

export function generateMetadata({ params }: { params: { slug: string; productSlug: string } }): Metadata {
  if (params.slug === "mak-ag") {
    const cat = makAgCategories.find((c) => c.slug === params.productSlug);
    if (!cat) return { title: "Not Found" };
    return { title: `${cat.label} — Coming Soon | MAK AG | Commander Group` };
  }
  if (params.slug !== "gharbeen") return { title: "Not Found" };
  const product = findProductByUrlSlug(params.productSlug);
  if (!product) return { title: "Not Found" };
  return { title: `${product.name} | Gharbeen | Commander Group` };
}

export default function ProductPage({ params }: { params: { slug: string; productSlug: string } }) {
  if (params.slug === "mak-ag") {
    const cat = makAgCategories.find((c) => c.slug === params.productSlug);
    if (!cat) return notFound();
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
              <p className="intro-eyebrow" style={{ color: "var(--text-secondary)" }}>MAK AG · {cat.label}</p>
              <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 16 }}>Coming Soon</h1>
              <p style={{ fontSize: 18, color: "var(--text-secondary)", maxWidth: 520, margin: "0 auto 32px" }}>
                Our {cat.label.toLowerCase()} product line is currently being prepared. Check back soon for updates.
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
  const p = findProductByUrlSlug(params.productSlug);
  if (!p) return notFound();

  const catSlug = p.category.toLowerCase().replace(/ /g, "-");

  return (
    <>
      <section className="product-detail-hero">
        <div className="container">
          <Reveal>
            <Link href="/companies/gharbeen/catalogue" className="product-detail-back">&larr; Back to Catalogue</Link>
          </Reveal>
          <div className="product-detail-layout">
            <Reveal>
              <div className="product-detail-img">
                <img src={asset(`/img/${p.imgDir}/${p.slug}.webp`)} alt={p.name} />
              </div>
            </Reveal>
            <Reveal>
              <div className="product-detail-info">
                <span className={`catalogue-badge catalogue-badge--${catSlug}`}>{p.category}</span>
                <h1 className="product-detail-name">{p.name}</h1>

                <div className="product-detail-specs">
                  <div className="product-detail-row">
                    <span className="product-detail-label">Active Ingredient</span>
                    <span className="product-detail-value">{p.active}</span>
                  </div>
                  <div className="product-detail-row">
                    <span className="product-detail-label">Formulation</span>
                    <span className="product-detail-value">{p.formulation}</span>
                  </div>
                  <div className="product-detail-row">
                    <span className="product-detail-label">Pack Size</span>
                    <span className="product-detail-value">{p.size}</span>
                  </div>
                </div>

                <ProductCTA name={p.name} size={p.size} formulation={p.formulation} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="card-section" style={{ textAlign: "center", background: "var(--bg-alt)" }}>
        <div className="container">
          <Reveal>
            <p className="intro-eyebrow">Explore More</p>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 38px)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 12 }}>Browse Our Products</h2>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/companies/gharbeen/catalogue" className="btn btn-primary">Full Catalogue</Link>
              <Link href="/companies/gharbeen" className="btn btn-secondary">Gharbeen Overview</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
