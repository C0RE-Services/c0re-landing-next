import { useId } from "react";

/**
 * The c0re strength app icon, redrawn from the app's icon file:
 * a white ring and dumbbell, tilted 12 degrees, on the red gradient.
 */
export default function AppIcon({
  size = 40,
  className,
  title,
}: {
  size?: number;
  className?: string;
  title?: string;
}) {
  const id = useId();
  const fill = `${id}-fill`;
  const sheen = `${id}-sheen`;
  const shadow = `${id}-shadow`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ff4e45" />
          <stop offset="1" stopColor="#d00a3d" />
        </linearGradient>
        <linearGradient id={sheen} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id={shadow} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="16"
            floodColor="#000"
            floodOpacity="0.28"
          />
        </filter>
      </defs>
      <rect width="1024" height="1024" rx="230" fill={`url(#${fill})`} />
      <rect width="1024" height="1024" rx="230" fill={`url(#${sheen})`} />
      <g
        fill="#fff"
        transform="rotate(-12 512 512)"
        filter={`url(#${shadow})`}
      >
        <path
          fillRule="evenodd"
          d="M512 173a339 339 0 1 1 0 678 339 339 0 1 1 0-678Zm0 101a238 238 0 1 0 0 476 238 238 0 1 0 0-476Z"
        />
        <rect x="356" y="477" width="312" height="70" rx="12" />
        <rect x="370" y="394" width="74" height="236" rx="24" />
        <rect x="580" y="394" width="74" height="236" rx="24" />
        <rect x="313" y="441" width="40" height="142" rx="17" />
        <rect x="671" y="441" width="40" height="142" rx="17" />
      </g>
    </svg>
  );
}
