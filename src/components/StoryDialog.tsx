"use client";

import { useRef } from "react";
import { CloseIcon } from "./Icons";

export default function StoryDialog({ name, body, facts }: { name: string; body: string[]; facts: [string, string][] }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="btn btn-ghost" onClick={() => ref.current?.showModal()}>
        The full story
      </button>
      <dialog
        ref={ref}
        className="story"
        aria-label={`About ${name}`}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <button type="button" className="story-close" onClick={() => ref.current?.close()} aria-label="Close">
          <CloseIcon size={20} />
        </button>
        <h3>{name}</h3>
        {body.map((t) => (
          <p key={t.slice(0, 24)}>{t}</p>
        ))}
        <dl className="facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </dialog>
    </>
  );
}
