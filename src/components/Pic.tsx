import type { Photo } from "@/data/photos";

/** A photo shown in its own shape (portrait or landscape), never stretched past what its size can take. */
export default function Pic({ p, className = "", eager = false }: { p: Photo; className?: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`pic ${className}`}
      src={p.src}
      alt={p.alt}
      width={p.w}
      height={p.h}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={{ maxWidth: `${Math.round(p.w * 2.4)}px`, aspectRatio: `${p.w} / ${p.h}` }}
    />
  );
}
