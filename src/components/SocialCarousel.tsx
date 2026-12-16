"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { socialGalleryVideos, socialHighlights } from "@/content/data";

const typeMap: Record<string, string> = Object.fromEntries(
  socialHighlights.map((v) => [v.id, v.type]),
);

function fbEmbed(id: string, w: number, autoplay = false) {
  const path = typeMap[id] === "video"
    ? `https://www.facebook.com/COMMANDERGROUPMULTAN/videos/${id}/`
    : `https://www.facebook.com/reel/${id}/`;
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(path)}&show_text=false&width=${w}${autoplay ? "&autoplay=true" : ""}`;
}

const CATEGORIES = ["Group Documentary", "Field Results", "Events"] as const;
const AUTO_INTERVAL = 4000;

export default function SocialCarousel() {
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [autoPaused, setAutoPaused] = useState(false);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const filtered = socialGalleryVideos.filter((v) => v.category === activeCategory);

  const total = filtered.length;

  const getPos = (i: number) => {
    let diff = i - currentIndex;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    setCurrentIndex(0);
    setPlaying(false);
  }, [activeCategory]);

  useEffect(() => {
    if (autoPaused || playing) {
      if (autoRef.current) clearInterval(autoRef.current);
      return;
    }
    autoRef.current = setInterval(next, AUTO_INTERVAL);
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, [autoPaused, playing, next]);

  const handleTileClick = (i: number) => {
    if (i === currentIndex) {
      setPlaying(true);
    } else {
      setCurrentIndex(i);
    }
  };

  const closePlayer = () => setPlaying(false);

  const current = filtered[currentIndex];

  return (
    <section className="social-carousel-section">
      <div className="sc-card">
        <div className="sc-intro">
          <span className="sc-eyebrow">FOLLOW US</span>
          <h2 className="sc-title">
            Social Media <span>Gallery</span>
          </h2>
          <p className="sc-desc">
            Latest videos from our social media — group documentary, field results, and events.
          </p>
        </div>

        <div className="sc-categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={activeCategory === cat ? "active" : ""}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={`sc-stage${playing ? " sc-playing" : ""}`}>
          <div className="sc-track">
            {filtered.map((item, i) => {
              const pos = getPos(i);
              if (Math.abs(pos) > 2) return null;
              return (
                <button
                  key={`${item.id}-${item.category}-${i}`}
                  className="sc-tile"
                  data-pos={pos}
                  onClick={() => handleTileClick(i)}
                  aria-label={item.title}
                >
                  <iframe
                    src={fbEmbed(item.id, 400)}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    title={item.title}
                    tabIndex={-1}
                    style={{ pointerEvents: pos === 0 ? "auto" : "none" }}
                  />
                  <div className="sc-tile-overlay" />
                  <span className="sc-tile-name">{item.title}</span>
                  {pos === 0 && (
                    <span className="sc-play">&#9654;</span>
                  )}
                </button>
              );
            })}
          </div>

          {playing && (
            <div className="sc-player">
              <iframe
                src={fbEmbed(current?.id ?? "", 600, true)}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                title={current?.title}
              />
              <button className="sc-close" onClick={closePlayer} aria-label="Close video">
                ✕ Close
              </button>
            </div>
          )}

          <button className="sc-arrow sc-prev" onClick={prev} aria-label="Previous video">
            &#8249;
          </button>
          <button className="sc-arrow sc-next" onClick={next} aria-label="Next video">
            &#8250;
          </button>
        </div>

        <div className="sc-details">
          <div className="sc-dots">
            {filtered.map((_, i) => (
              <button
                key={i}
                className={`sc-dot${i === currentIndex ? " active" : ""}`}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <h3 className="sc-current-title">{current?.title}</h3>
          <p className="sc-current-cat">
            Commander Group · <span>{current?.category}</span>
          </p>
          <div className="sc-controls">
            <button
              className="sc-ctrl"
              onClick={() => setAutoPaused(!autoPaused)}
            >
              {autoPaused ? "▶ Resume slideshow" : "Ⅱ Pause slideshow"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
