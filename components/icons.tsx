import type { ReactNode } from "react";

/** Small line icons drawn for this site. */
const paths = {
  dumbbell: (
    <>
      <path d="M8 12h8" />
      <rect x="5" y="7.5" width="3" height="9" rx="1.2" />
      <rect x="16" y="7.5" width="3" height="9" rx="1.2" />
      <path d="M2.5 10v4M21.5 10v4" />
    </>
  ),
  trend: (
    <>
      <path d="M3 17l5.5-5.5 4 4L21 7" />
      <path d="M15 7h6v6" />
    </>
  ),
  recovery: (
    <>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
      <path d="M8.5 12h2l1.2-2.2 1.6 4 1.1-1.8h1.6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  timer: (
    <>
      <circle cx="12" cy="13.5" r="7" />
      <path d="M12 13.5V9.5M9.5 3h5" />
    </>
  ),
  airpods: (
    <>
      <path d="M7.5 4.5a3.5 3.5 0 0 0 0 7h1v8" />
      <path d="M16.5 4.5a3.5 3.5 0 0 1 0 7h-1v8" />
    </>
  ),
  voice: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
    </>
  ),
  island: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="3" />
      <rect x="9.5" y="5" width="5" height="2" rx="1" />
    </>
  ),
  plates: (
    <>
      <path d="M2.5 12h19" />
      <rect x="6" y="5" width="2.6" height="14" rx="1.2" />
      <rect x="10.2" y="7.5" width="2.2" height="9" rx="1.1" />
      <rect x="15.4" y="5" width="2.6" height="14" rx="1.2" />
    </>
  ),
  list: (
    <>
      <path d="M9 6.5h11M9 12h11M9 17.5h11" />
      <circle cx="4.75" cy="6.5" r="1" />
      <circle cx="4.75" cy="12" r="1" />
      <circle cx="4.75" cy="17.5" r="1" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.2l1.3-2h6l1.3 2h1.2A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5Z" />
      <circle cx="12" cy="12.5" r="3.2" />
    </>
  ),
  gym: (
    <>
      <path d="M4 20V9l8-5 8 5v11" />
      <path d="M9.5 20v-6h5v6" />
    </>
  ),
  body: (
    <>
      <circle cx="12" cy="5" r="2.2" />
      <path d="M4.5 9.5h15M12 9.5v5.5M8.5 21l3.5-6 3.5 6" />
    </>
  ),
  target: <path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9Z" />,
  log: (
    <>
      <path d="M4 12a8 8 0 1 0 2.6-5.9" />
      <path d="M4 4.5V8h3.5M12 8v4.2l2.8 1.8" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="3" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.8" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  toggle: (
    <>
      <rect x="2.5" y="7" width="19" height="10" rx="5" />
      <circle cx="16.5" cy="12" r="2.6" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

export default function Icon({
  name,
  size = 22,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
