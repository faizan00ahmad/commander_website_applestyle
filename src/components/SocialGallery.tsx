"use client";

import { useState } from "react";
import { socialHighlights, socialGalleryVideos } from "@/content/data";

const videoTitles: Record<string, string> = Object.fromEntries(
  socialGalleryVideos.map((v) => [v.id, v.title]),
);

export default function SocialGallery() {
  const videos = socialHighlights.slice(0, 6);
  const [active, setActive] = useState(0);

  const embedUrl = (v: (typeof socialHighlights)[number], w: number, h: number) => {
    const path = v.type === "video"
      ? `https://www.facebook.com/COMMANDERGROUPMULTAN/videos/${v.id}/`
      : `https://www.facebook.com/reel/${v.id}/`;
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(path)}&show_text=false&width=${w}&height=${h}`;
  };

  return (
    <div className="sg-layout">
      <div className="sg-player">
        <div className="sg-player-screen">
          <iframe
            key={videos[active].id}
            src={embedUrl(videos[active], 640, 360)}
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
                  src={embedUrl(v, 160, 90)}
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
