"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CATS, type GalleryItem } from "@/data/photos";
import { ChevronIcon } from "./Icons";

export default function GalleryViewer({ photos }: { photos: GalleryItem[] }) {
  const [cat, setCat] = useState<string>("all");
  const [i, setI] = useState(0);
  const strip = useRef<HTMLUListElement>(null);
  const start = useRef<number | null>(null);

  const list = useMemo(() => (cat === "all" ? photos : photos.filter((p) => p.cat === cat)), [cat, photos]);
  const n = list.length;
  const cur = list[Math.min(i, n - 1)];
  const go = (k: number) => setI((k + n) % n);

  useEffect(() => setI(0), [cat]);

  useEffect(() => {
    const el = strip.current;
    const th = el?.children[i] as HTMLElement | undefined;
    if (!el || !th) return;
    el.scrollTo({ left: th.offsetLeft - (el.clientWidth - th.clientWidth) / 2, behavior: "smooth" });
  }, [i, cat]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const counts = (id: string) => (id === "all" ? photos.length : photos.filter((p) => p.cat === id).length);

  return (
    <section className="gv" aria-label="Photo gallery">
      <div className="gv-amb" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={cur.src} src={cur.src} alt="" />
      </div>

      <ul className="gv-cats" role="tablist" aria-label="Filter photos">
        {CATS.map((c) => (
          <li key={c.id}>
            <button type="button" role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)}>
              {c.label} <small>{counts(c.id)}</small>
            </button>
          </li>
        ))}
      </ul>

      <div
        className="gv-stage"
        onPointerDown={(e) => (start.current = e.clientX)}
        onPointerUp={(e) => {
          if (start.current === null) return;
          const dx = e.clientX - start.current;
          start.current = null;
          if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
        }}
      >
        <button type="button" className="gv-btn prev" onClick={() => go(i - 1)} aria-label="Previous photo">
          <ChevronIcon dir="left" size={26} />
        </button>
       {cur.h > cur.w * 1.02 ? (
  <div className="gv-tall" key={cur.src}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="gv-tall-bg" src={cur.src} alt="" draggable={false} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      className="gv-tall-main"
      src={cur.src}
      alt={cur.alt}
      draggable={false}
      style={{ height: `min(calc(100% - 1.6rem), ${Math.round(cur.h * 1.7)}px)`, maxWidth: `${Math.round(cur.w * 1.7)}px` }}
    />
  </div>
) : (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    key={cur.src}
    className="gv-main"
    src={cur.src}
    alt={cur.alt}
    draggable={false}
    style={{ maxWidth: `min(92vw, ${Math.round(cur.w * 2.6)}px)`, aspectRatio: `${cur.w} / ${cur.h}` }}
  />
)}
        <button type="button" className="gv-btn next" onClick={() => go(i + 1)} aria-label="Next photo">
          <ChevronIcon dir="right" size={26} />
        </button>
      </div>

      <p className="gv-cap">
        <span>{cur.alt}</span>
        <span>
          {Math.min(i, n - 1) + 1} / {n}
        </span>
      </p>

      <ul className="gv-thumbs" ref={strip}>
        {list.map((p, k) => (
          <li key={p.src}>
            <button
              type="button"
              className={k === i ? "on" : ""}
              onClick={() => setI(k)}
              aria-label={`Show photo ${k + 1}: ${p.alt}`}
              aria-current={k === i}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt="" loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
