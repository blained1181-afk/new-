"use client";

import { useRef, useState } from "react";
import type { Photo } from "@/data/photos";
import { ChevronIcon } from "./Icons";

export default function Deck({ photos, label }: { photos: Photo[]; label: string }) {
  const [i, setI] = useState(0);
  const start = useRef<number | null>(null);
  const n = photos.length;
  const go = (k: number) => setI((k + n) % n);

  return (
    <div
      className="deck"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
    >
      <div
        className="deck-frame"
        onPointerDown={(e) => (start.current = e.clientX)}
        onPointerUp={(e) => {
          if (start.current === null) return;
          const dx = e.clientX - start.current;
          start.current = null;
          if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
        }}
        onPointerCancel={() => (start.current = null)}
      >
        {photos.map((p, k) => {
          const tall = p.h > p.w * 1.02;
          return (
            <div key={p.src} className={`slide${k === i ? " on" : ""}${tall ? " tall" : ""}`} aria-hidden={k !== i}>
              {tall && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="slide-bg" src={p.src} alt="" draggable={false} />
              )}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="slide-main"
                src={p.src}
                alt={k === i ? p.alt : ""}
                draggable={false}
                decoding="async"
                style={tall ? { maxWidth: `${Math.round(p.w * 2.6)}px`, maxHeight: `${Math.round(p.h * 2.6)}px` } : undefined}
              />
            </div>
          );
        })}
        <button type="button" className="deck-btn prev" onClick={() => go(i - 1)} aria-label="Previous photo">
          <ChevronIcon dir="left" size={22} />
        </button>
        <button type="button" className="deck-btn next" onClick={() => go(i + 1)} aria-label="Next photo">
          <ChevronIcon dir="right" size={22} />
        </button>
      </div>
      <div className="deck-meta">
        <span>{photos[i].alt}</span>
        <span className="deck-count">
          {i + 1} / {n}
        </span>
      </div>
    </div>
  );
}
