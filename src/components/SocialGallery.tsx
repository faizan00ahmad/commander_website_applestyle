"use client";

import { useState } from "react";
import { socialHighlights } from "@/content/data";

const videoTitles: Record<string, string> = {
  "2299407660792251": "Dealer Conference 2026",
  "1688699839590479": "Commander Group Overview",
  "1401285121796334": "Field Results Showcase",
  "3030880800585375": "Product Demo: Herbicides",
  "3071145966420863": "Farmer Success Story",
  "1668867044938826": "Gharbeen Distribution Network",
  "1437390338517983": "Commander Agro Facility Tour",
  "2133701770567742": "Crop Protection Solutions",
  "1365787202113269": "MAK AG Innovation",
  "2033444237284642": "Seed Quality Standards",
  "2731135244007692": "LPG Operations",
  "698635022663553": "Community Impact",
  "3987702088130322": "Annual Review Highlights",
};

export default function SocialGallery() {
  const videos = socialHighlights.slice(0, 6);
  const [active, setActive] = useState(0);

  const embedUrl = (id: string, w: number, h: number) =>
    `https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/${id}/&show_text=false&width=${w}&height=${h}`;

  return (
    <div className="sg-layout">
      <div className="sg-player">
        <div className="sg-player-screen">
          <iframe
            key={videos[active].id}
            src={embedUrl(videos[active].id, 640, 360)}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            title="Social media video player"
          />
        </div>
        <div className="sg-player-info">
          <h3 className="sg-player-title">{videoTitles[videos[active].id] || `Video ${active + 1}`}</h3>
          <p className="sg-player-channel">Commander Group</p>
        </div>
      </div>
      <div className="sg-playlist">
        <div className="sg-playlist-header">
          <span className="sg-playlist-label">Playlist</span>
          <span className="sg-playlist-count">{videos.length} videos</span>
        </div>
        <div className="sg-playlist-list">
          {videos.map((v, i) => (
            <button
              key={v.id}
              className={`sg-item${i === active ? " sg-item--active" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="sg-item-num">{i + 1}</span>
              <div className="sg-item-thumb">
                <iframe
                  src={embedUrl(v.id, 160, 90)}
                  tabIndex={-1}
                  loading="lazy"
                  title={`Thumbnail ${i + 1}`}
                />
                <div className="sg-item-play">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
              <div className="sg-item-info">
                <span className="sg-item-title">{videoTitles[v.id] || `Video ${i + 1}`}</span>
                <span className="sg-item-channel">Commander Group</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
