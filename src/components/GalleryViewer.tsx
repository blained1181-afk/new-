"use client";

import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/data/photos";
import { ChevronIcon } from "./Icons";

const SECONDS = 5;

export default function GalleryViewer({ photos }: { photos: GalleryItem[] }) {
  const n = photos.length;
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // pointer resting on the slideshow
  const [reduced, setReduced] = useState(false);
  const start = useRef<number | null>(null);
  const go = (k: number) => setI(((k % n) + n) % n);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    if (m.matches) setPlaying(false);
  }, []);

  const running = playing && !held && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % n), SECONDS * 1000);
    return () => window.clearTimeout(t);
  }, [i, running, n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // only the neighbours are in the page, so the rest load as you go
  const near = [-1, 0, 1].map((d) => ((i + d) % n + n) % n);
  const shown = Array.from(new Set(near));

  return (
    <section
      className="gv"
      aria-roledescription="carousel"
      aria-label="Photo gallery"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onPointerDown={(e) => (start.current = e.clientX)}
      onPointerUp={(e) => {
        if (start.current === null) return;
        const dx = e.clientX - start.current;
        start.current = null;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      }}
    >
      {shown.map((k) => {
        const p = photos[k];
        const tall = p.h > p.w * 1.02;
        const cap = tall ? 1.7 : 2.6;
        return (
          <div key={p.src} className={`gv-slide${k === i ? " on" : ""}`} aria-hidden={k !== i}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="gv-bg" src={p.src} alt="" draggable={false} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="gv-photo"
              src={p.src}
              alt={k === i ? p.alt : ""}
              draggable={false}
              style={{
                maxWidth: `min(94vw, ${Math.round(p.w * cap)}px)`,
                maxHeight: `min(100%, ${Math.round(p.h * cap)}px)`,
              }}
            />
          </div>
        );
      })}

      <button type="button" className="gv-btn prev" onClick={() => go(i - 1)} aria-label="Previous photo">
        <ChevronIcon dir="left" size={26} />
      </button>
      <button type="button" className="gv-btn next" onClick={() => go(i + 1)} aria-label="Next photo">
        <ChevronIcon dir="right" size={26} />
      </button>

      <div className="gv-bar">
        <span className="gv-count" aria-live="off">
          {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <button
          type="button"
          className="gv-play"
          onClick={() => setPlaying((v) => !v)}
          aria-label={running || (playing && held) ? "Pause slideshow" : "Play slideshow"}
        >
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      {running && <span key={i} className="gv-progress" style={{ animationDuration: `${SECONDS}s` }} aria-hidden="true" />}
      <p className="sr-only" aria-live="polite">{photos[i].alt}</p>
    </section>
  );
}
