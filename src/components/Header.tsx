"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { companies } from "@/content/data";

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
      <div className="header-inner">
        <Link href="/" className="header-logo">
          <img src={asset("/img/commander-logo.png")} alt="Commander Group" />
        </Link>
        <nav className={`nav${open ? " open" : ""}`}>
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setOpen(false)}>About</Link>
          <div className="dd">
            <Link href="/companies" onClick={() => setOpen(false)}>Companies</Link>
            <div className="dd-menu">
              {companies.map((c) => (
                <Link key={c.slug} href={`/companies/${c.slug}`} data-company={c.slug} onClick={() => setOpen(false)}>{c.short}</Link>
              ))}
            </div>
          </div>
          <Link href="/leadership" onClick={() => setOpen(false)}>Leadership</Link>
          <Link href="/career" onClick={() => setOpen(false)}>Career</Link>
          <Link href="/feedback" onClick={() => setOpen(false)}>Feedback</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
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
    </header>
  );
}
