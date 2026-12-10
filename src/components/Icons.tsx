type P = { size?: number };
const base = (size = 22) => ({ width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true as const, fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

export function FacebookIcon({ size }: P) {
  return (
    <svg {...base(size)}>
      <path d="M14 8.5h2.2V5.2H14c-2.2 0-3.6 1.5-3.6 3.7v1.7H8.2v3.3h2.2V21h3.4v-6.1h2.3l.5-3.3h-2.8V9.1c0-.4.3-.6.7-.6Z" />
    </svg>
  );
}
export function InstagramIcon({ size }: P) {
  return (
    <svg {...base(size)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.6" fill="currentColor" />
    </svg>
  );
}
export function WhatsAppIcon({ size }: P) {
  return (
    <svg {...base(size)}>
      <path d="M4 20l1.2-4.1A8 8 0 1 1 8.2 19L4 20Z" />
      <path d="M9.2 8.8c.2-.5.5-.5.8-.4.2.5.6 1.3.5 1.6-.2.5-.6.7-.5 1 .5 1 1.3 1.8 2.4 2.3.3.1.5-.3.8-.6.3-.3.6-.1 1.2.2.5.3.6.4.5.8-.2.7-1 1.1-1.7 1.1-2.4-.3-4.5-2.2-5.1-4.5-.1-.7.1-1.2.5-1.5Z" />
    </svg>
  );
}
export function PhoneIcon({ size }: P) {
  return (
    <svg {...base(size)}>
      <path d="M6.5 4h3l1.4 3.7-1.9 1.2a11 11 0 0 0 5.1 5.1l1.2-1.9 3.7 1.4v3A2.5 2.5 0 0 1 16.5 19 12.5 12.5 0 0 1 5 7.5 2.5 2.5 0 0 1 6.5 4Z" />
    </svg>
  );
}
export function MailIcon({ size }: P) {
  return (
    <svg {...base(size)}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7.5 7.5 6 7.5-6" />
    </svg>
  );
}
export function ChevronIcon({ size, dir = "right" }: P & { dir?: "left" | "right" }) {
  return (
    <svg {...base(size)}>
      <path d={dir === "right" ? "m9 5 7 7-7 7" : "m15 5-7 7 7 7"} />
    </svg>
  );
}
export function CloseIcon({ size }: P) {
  return (
    <svg {...base(size)}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}
