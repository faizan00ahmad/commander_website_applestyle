"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { companies } from "@/content/data";

const categoryItems = [
  { label: "Fungicide", slug: "fungicide" },
  { label: "Herbicide", slug: "herbicide" },
  { label: "Insecticide", slug: "insecticide" },
  { label: "Crop Nutrition", slug: "crop-nutrition" },
  { label: "Soil Conditioner", slug: "soil-conditioner" },
];

const subMenuItems: Record<string, { label: string; href: string }[]> = {
  gharbeen: categoryItems.map((c) => ({
    label: c.label,
    href: `/companies/gharbeen/catalogue#${c.slug}`,
  })),
  "mak-ag": categoryItems.map((c) => ({
    label: c.label,
    href: `/companies/mak-ag/catalogue/${c.slug}`,
  })),
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "dark");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  return (
    <header className="header">
      <div className="header-row">
        <Link href="/" className="header-logo-pill">
          <img src={asset("/img/commander-logo.png")} alt="Commander Group" />
        </Link>
        <div className="header-nav-pill">
          <nav className="nav nav-desktop">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <div className="dd">
              <Link href="/companies">Companies</Link>
              <div className="dd-menu">
                {companies.map((c) => {
                  const subs = subMenuItems[c.slug];
                  if (subs) {
                    return (
                      <div key={c.slug} className="dd-sub">
                        <Link href={`/companies/${c.slug}`} data-company={c.slug}>{c.short}</Link>
                        <div className="dd-sub-menu">
                          {subs.map((s) => (
                            <Link key={s.href} href={s.href}>{s.label}</Link>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <Link key={c.slug} href={`/companies/${c.slug}`} data-company={c.slug}>{c.short}</Link>
                  );
                })}
              </div>
            </div>
            <Link href="/leadership">Leadership</Link>
            <Link href="/career">Career</Link>
            <Link href="/feedback">Feedback</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="nav-actions">
            <button className="search-btn" aria-label="Search" onClick={() => {
              const el = document.querySelector<HTMLInputElement>('.product-search-input, .catalogue-search input');
              if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus(); }
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            </button>
            <button className="theme-btn" onClick={toggle} aria-label="Toggle theme">
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </div>
      <nav className={`nav nav-mobile${open ? " open" : ""}`}>
        <Link href="/" onClick={() => setOpen(false)}>Home</Link>
        <Link href="/about" onClick={() => setOpen(false)}>About</Link>
        <div className="dd">
          <Link href="/companies" onClick={() => setOpen(false)}>Companies</Link>
          <div className="dd-menu">
            {companies.map((c) => {
              const subs = subMenuItems[c.slug];
              if (subs) {
                return (
                  <div key={c.slug} className="dd-sub">
                    <Link href={`/companies/${c.slug}`} data-company={c.slug} onClick={() => setOpen(false)}>{c.short}</Link>
                    <div className="dd-sub-menu">
                      {subs.map((s) => (
                        <Link key={s.href} href={s.href} onClick={() => setOpen(false)}>{s.label}</Link>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <Link key={c.slug} href={`/companies/${c.slug}`} data-company={c.slug} onClick={() => setOpen(false)}>{c.short}</Link>
              );
            })}
          </div>
        </div>
        <Link href="/leadership" onClick={() => setOpen(false)}>Leadership</Link>
        <Link href="/career" onClick={() => setOpen(false)}>Career</Link>
        <Link href="/feedback" onClick={() => setOpen(false)}>Feedback</Link>
        <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </nav>
    </header>
  );
}
