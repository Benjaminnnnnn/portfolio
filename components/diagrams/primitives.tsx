import type { ReactNode } from "react";

export type Pt = [number, number];

export type IconName =
  | "browser"
  | "terminal"
  | "server"
  | "database"
  | "shield"
  | "lock"
  | "clock"
  | "cube"
  | "layers"
  | "code"
  | "cpu"
  | "file"
  | "globe"
  | "spark"
  | "user"
  | "check"
  | "x"
  | "card"
  | "video"
  | "grid";

export function DiagramIcon({
  name,
  x,
  y,
  tone = "neutral",
}: {
  name: IconName;
  x: number;
  y: number;
  tone?: "neutral" | "primary" | "success" | "danger" | "amber";
}) {
  let glyph: ReactNode;
  switch (name) {
    case "browser":
      glyph = (
        <>
          <rect x="2" y="3" width="12" height="10" rx="1.8" />
          <line x1="2" y1="6.2" x2="14" y2="6.2" />
          <circle cx="4.2" cy="4.6" r="0.5" fill="currentColor" stroke="none" />
          <circle cx="6.2" cy="4.6" r="0.5" fill="currentColor" stroke="none" />
        </>
      );
      break;
    case "terminal":
      glyph = (
        <>
          <rect x="2" y="3" width="12" height="10" rx="1.8" />
          <polyline points="5,6.5 7,8.3 5,10" />
          <line x1="8.5" y1="10" x2="11.2" y2="10" />
        </>
      );
      break;
    case "server":
      glyph = (
        <>
          <rect x="2.5" y="2.5" width="11" height="4.5" rx="1.2" />
          <rect x="2.5" y="9" width="11" height="4.5" rx="1.2" />
          <circle cx="5" cy="4.75" r="0.6" fill="currentColor" stroke="none" />
          <circle cx="5" cy="11.25" r="0.6" fill="currentColor" stroke="none" />
        </>
      );
      break;
    case "database":
      glyph = (
        <>
          <ellipse cx="8" cy="4.2" rx="5" ry="2" />
          <path d="M3 4.2v7.6c0 1.1 2.2 2 5 2s5-.9 5-2V4.2" />
          <path d="M3 8c0 1.1 2.2 2 5 2s5-.9 5-2" />
        </>
      );
      break;
    case "shield":
      glyph = (
        <>
          <path d="M8 2.2L13 4.2v3.6c0 3.1-2.1 5.1-5 6-2.9-.9-5-2.9-5-6V4.2L8 2.2z" />
          <polyline points="5.8,8.1 7.3,9.6 10.4,6.4" />
        </>
      );
      break;
    case "lock":
      glyph = (
        <>
          <rect x="3.5" y="7.2" width="9" height="6.3" rx="1.4" />
          <path d="M5.5 7.2V5.3a2.5 2.5 0 0 1 5 0v1.9" />
        </>
      );
      break;
    case "clock":
      glyph = (
        <>
          <circle cx="8" cy="8" r="5.6" />
          <polyline points="8,4.8 8,8 10.4,9.4" />
        </>
      );
      break;
    case "cube":
      glyph = (
        <>
          <polygon points="8,2.2 13.2,5.1 13.2,10.9 8,13.8 2.8,10.9 2.8,5.1" />
          <polyline points="2.8,5.1 8,8 13.2,5.1" />
          <line x1="8" y1="8" x2="8" y2="13.8" />
        </>
      );
      break;
    case "layers":
      glyph = (
        <>
          <polygon points="8,2.5 13.5,5.5 8,8.5 2.5,5.5" />
          <polyline points="2.5,8.5 8,11.5 13.5,8.5" />
          <polyline points="2.5,11.2 8,14 13.5,11.2" />
        </>
      );
      break;
    case "code":
      glyph = (
        <>
          <polyline points="5.5,5 2.5,8 5.5,11" />
          <polyline points="10.5,5 13.5,8 10.5,11" />
          <line x1="9" y1="3.8" x2="7" y2="12.2" />
        </>
      );
      break;
    case "cpu":
      glyph = (
        <>
          <rect x="4.5" y="4.5" width="7" height="7" rx="1.2" />
          <line x1="6.5" y1="2" x2="6.5" y2="4.5" />
          <line x1="9.5" y1="2" x2="9.5" y2="4.5" />
          <line x1="6.5" y1="11.5" x2="6.5" y2="14" />
          <line x1="9.5" y1="11.5" x2="9.5" y2="14" />
          <line x1="2" y1="6.5" x2="4.5" y2="6.5" />
          <line x1="2" y1="9.5" x2="4.5" y2="9.5" />
          <line x1="11.5" y1="6.5" x2="14" y2="6.5" />
          <line x1="11.5" y1="9.5" x2="14" y2="9.5" />
        </>
      );
      break;
    case "file":
      glyph = (
        <>
          <path d="M4 2.5h5.2l3.3 3.3V13.5H4z" />
          <polyline points="9.2,2.5 9.2,5.8 12.5,5.8" />
          <line x1="6" y1="8.6" x2="10.4" y2="8.6" />
          <line x1="6" y1="10.8" x2="9.4" y2="10.8" />
        </>
      );
      break;
    case "globe":
      glyph = (
        <>
          <circle cx="8" cy="8" r="5.6" />
          <ellipse cx="8" cy="8" rx="2.5" ry="5.6" />
          <line x1="2.4" y1="8" x2="13.6" y2="8" />
        </>
      );
      break;
    case "spark":
      glyph = (
        <path d="M8 2.2l1.4 4.1 4.1 1.4-4.1 1.4L8 13.2l-1.4-4.1-4.1-1.4 4.1-1.4z" />
      );
      break;
    case "user":
      glyph = (
        <>
          <circle cx="8" cy="5.5" r="2.5" />
          <path d="M3.2 13.4c.7-2.4 2.5-3.6 4.8-3.6s4.1 1.2 4.8 3.6" />
        </>
      );
      break;
    case "check":
      glyph = (
        <>
          <circle cx="8" cy="8" r="5.6" />
          <polyline points="5.5,8.2 7.2,9.9 10.6,6.3" />
        </>
      );
      break;
    case "x":
      glyph = (
        <>
          <circle cx="8" cy="8" r="5.6" />
          <line x1="5.8" y1="5.8" x2="10.2" y2="10.2" />
          <line x1="10.2" y1="5.8" x2="5.8" y2="10.2" />
        </>
      );
      break;
    case "card":
      glyph = (
        <>
          <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
          <line x1="2" y1="6.8" x2="14" y2="6.8" />
          <line x1="4.5" y1="9.8" x2="7.5" y2="9.8" />
        </>
      );
      break;
    case "video":
      glyph = (
        <>
          <rect x="2" y="3.5" width="12" height="9" rx="1.8" />
          <polygon points="6.8,6 10.6,8 6.8,10" fill="currentColor" stroke="none" />
        </>
      );
      break;
    case "grid":
      glyph = (
        <>
          <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="0.8" />
          <rect x="9" y="2.5" width="4.5" height="4.5" rx="0.8" />
          <rect x="2.5" y="9" width="4.5" height="4.5" rx="0.8" />
          <rect x="9" y="9" width="4.5" height="4.5" rx="0.8" />
        </>
      );
      break;
  }

  return (
    <g transform={`translate(${x} ${y})`} className={`td-icon td-icon-${tone}`}>
      <rect className={`td-icon-bg td-icon-bg-${tone}`} width={26} height={26} rx={6} />
      <g
        transform="translate(5 5)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {glyph}
      </g>
    </g>
  );
}

export function Zone({
  x,
  y,
  w,
  h,
  label,
  tone = "neutral",
  dashed,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  tone?: "neutral" | "blue" | "green" | "amber" | "red";
  dashed?: boolean;
}) {
  return (
    <g>
      <rect
        className={`td-zone td-zone-${tone}${dashed ? " td-zone-dashed" : ""}`}
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
      />
      <text className={`td-zone-label td-zone-label-${tone}`} x={x + 12} y={y + 20}>
        {label}
      </text>
    </g>
  );
}

export function Node({
  x,
  y,
  w,
  h = 52,
  icon,
  title,
  sub,
  tone = "neutral",
  dashed,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  icon?: IconName;
  title: string;
  sub?: string;
  tone?: "neutral" | "primary" | "success" | "danger" | "amber";
  dashed?: boolean;
}) {
  const tx = icon ? 46 : 14;
  const iconY = Math.round((h - 26) / 2);
  const titleY = sub ? Math.round(h / 2) - 3 : Math.round(h / 2) + 4;
  const subY = Math.round(h / 2) + 13;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        className={`td-node td-node-${tone}${dashed ? " td-node-dashed" : ""}`}
        width={w}
        height={h}
        rx={6}
      />
      {icon && <DiagramIcon name={icon} x={11} y={iconY} tone={tone} />}
      <text className="td-node-title" x={tx} y={titleY}>
        {title}
      </text>
      {sub && (
        <text className="td-node-sub" x={tx} y={subY}>
          {sub}
        </text>
      )}
    </g>
  );
}

export function Flow({
  p,
  tone = "primary",
  dashed,
  label,
  labelAt,
  labelAnchor = "middle",
}: {
  p: Pt[];
  tone?: "primary" | "muted" | "success" | "danger";
  dashed?: boolean;
  label?: string;
  labelAt?: Pt;
  labelAnchor?: "start" | "middle" | "end";
}) {
  const [[x1, y1], [x2, y2]] = p.slice(-2);
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const mid = labelAt ?? [(x1 + x2) / 2, (y1 + y2) / 2 - 7];
  return (
    <g className={`td-flow td-flow-${tone}${dashed ? " td-flow-dashed" : ""}`}>
      <polyline points={p.map(([x, y]) => `${x},${y}`).join(" ")} />
      <path d="M0 0-8-4v8z" transform={`translate(${x2} ${y2}) rotate(${angle})`} />
      {label && (
        <text className="td-flow-label" x={mid[0]} y={mid[1]} textAnchor={labelAnchor}>
          {label}
        </text>
      )}
    </g>
  );
}

export function Callout({
  x,
  y,
  w,
  lines,
  tone = "amber",
}: {
  x: number;
  y: number;
  w: number;
  lines: string[];
  tone?: "amber" | "neutral";
}) {
  const h = 14 + lines.length * 16;
  return (
    <g className={`td-callout td-callout-${tone}`} transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={6} />
      {lines.map((line, i) => (
        <text key={line} x={12} y={20 + i * 16}>
          {line}
        </text>
      ))}
    </g>
  );
}

export function Pill({
  x,
  y,
  w,
  text,
  tone = "neutral",
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  tone?: "neutral" | "primary" | "success" | "danger" | "amber";
}) {
  return (
    <g transform={`translate(${x} ${y})`} className={`td-pill td-pill-${tone}`}>
      <rect width={w} height={20} rx={10} />
      <text x={w / 2} y={13.5} textAnchor="middle">
        {text}
      </text>
    </g>
  );
}
