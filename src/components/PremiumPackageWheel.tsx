import React from "react";
import styles from "./PremiumPackageWheel.module.css";

export type WheelItem = {
  key: string;
  label: string;
  angle: number;
  gradientId: string;
  icon: "bulb" | "wand" | "gear" | "book" | "chat" | "grid";
  calloutLines: string[];
  calloutAnchor: "start" | "end";
  calloutX: number;
  calloutY: number;
};

export interface PremiumPackageWheelProps {
  title?: string;
  subtitle?: string;
  items?: WheelItem[];
  className?: string;
}

const CENTER = { x: 650, y: 380 };
const VIEWBOX = "0 0 1300 760";
const NODE_ORBIT = 220;
const NODE_OUTER = 78;
const CENTER_RADIUS = 112;

const defaultItems: WheelItem[] = [
    {
      key: "tipy",
      label: "Tipy",
      angle: -90,
      gradientId: "tipy",
      icon: "bulb",
      calloutLines: ['Co dávat, co nedávat,', 'na co si dát pozor', 'a o co se naopak opřít'],
      calloutAnchor: "start",
      calloutX: 1030,
      calloutY: 82,
    },
    {
      key: "triky",
      label: "Triky",
      angle: -30,
      gradientId: "triky",
      icon: "wand",
      calloutLines: ['Jak změnit nudné psaní', 'práce v rychlý a zábavný', 'proces :)'],
      calloutAnchor: "start",
      calloutX: 1088,
      calloutY: 252,
    },
    {
      key: "metody",
      label: "Metody",
      angle: 30,
      gradientId: "metody",
      icon: "gear",
      calloutLines: ['Vysvětlené použití', 'nejčastějších a nejdůležitějších', 'metod výzkumu / praktické části'],
      calloutAnchor: "start",
      calloutX: 1098,
      calloutY: 548,
    },
    {
      key: "navody",
      label: "Návody",
      angle: 90,
      gradientId: "navody",
      icon: "book",
      calloutLines: ['Na každou část práce dostanete', 'krok po kroku postup,', 'jak ji zpracovávat'],
      calloutAnchor: "start",
      calloutX: 980,
      calloutY: 684,
    },
    {
      key: "prompty",
      label: "Prompty",
      angle: 150,
      gradientId: "prompty",
      icon: "chat",
      calloutLines: ['Součástí jsou ty nejužitečnější', 'zadání pro AI, jak vygenerovat', 'naprosto cokoliv'],
      calloutAnchor: "end",
      calloutX: 270,
      calloutY: 548,
    },
    {
      key: "priklady",
      label: "Příklady",
      angle: 210,
      gradientId: "priklady",
      icon: "grid",
      calloutLines: ['Všechno je vysvětlené', 'na příkladech ze všech', 'možných oborů'],
      calloutAnchor: "end",
      calloutX: 208,
      calloutY: 252,
    }
];

function polarToCartesian(cx: number, cy: number, radius: number, angle: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

function createArcPath(cx: number, cy: number, radius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, radius, startAngle);
  const end = polarToCartesian(cx, cy, radius, endAngle);
  const largeArcFlag = ((endAngle - startAngle + 360) % 360) > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
}

function splitNodeGeometry(item: WheelItem) {
  const pos = polarToCartesian(CENTER.x, CENTER.y, NODE_ORBIT, item.angle);
  const dx = CENTER.x - pos.x;
  const dy = CENTER.y - pos.y;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  return {
    pos,
    arrowStart: { x: pos.x + ux * (NODE_OUTER + 8), y: pos.y + uy * (NODE_OUTER + 8) },
    arrowEnd: { x: CENTER.x - ux * (CENTER_RADIUS + 18), y: CENTER.y - uy * (CENTER_RADIUS + 18) },
  };
}

function renderIcon(kind: WheelItem["icon"]) {
  switch (kind) {
    case "bulb":
      return <g className={styles.nodeIcon}><path d="M-14 -6a14 14 0 1 1 28 0c0 5-2.5 9-6.4 11.8-2 1.4-3.2 3.1-3.8 5.2h-7.6c-.6-2.1-1.8-3.8-3.8-5.2C-11.5 3-14 -1-14 -6Z"/><path d="M-6 16h12"/><path d="M-4 20h8"/></g>;
    case "wand":
      return <g className={styles.nodeIcon}><path d="M-12 12 12-12"/><path d="M4-16v8"/><path d="M0-12h8"/><path d="M-16-4v6"/><path d="M-19-1h6"/><path d="M10 2v6"/><path d="M7 5h6"/></g>;
    case "gear":
      return <g className={styles.nodeIcon}><circle cx="0" cy="0" r="10"/><path d="M0-18v4M0 14v4M18 0h-4M-14 0h-4M12.7-12.7l-2.8 2.8M-9.9 9.9l-2.8 2.8M12.7 12.7l-2.8-2.8M-9.9-9.9l-2.8-2.8"/></g>;
    case "book":
      return <g className={styles.nodeIcon}><path d="M-16-12h13c5 0 9 4 9 9v19h-15c-4 0-7 3-7 3V-3c0-5 4-9 9-9Z"/><path d="M16-12H3c-5 0-9 4-9 9v19H9c4 0 7 3 7 3V-3c0-5-4-9-9-9Z"/></g>;
    case "chat":
      return <g className={styles.nodeIcon}><path d="M-17-6c0-7 6-12 16-12s16 5 16 12-6 12-16 12h-5l-9 7 2-9c-2.6-2.1-4-5.1-4-10Z"/><path d="M-6-5h.1M0-5h.1M6-5h.1"/></g>;
    case "grid":
      return <g className={styles.nodeIcon}><rect x="-16" y="-16" width="12" height="12" rx="2"/><rect x="4" y="-16" width="12" height="12" rx="2"/><rect x="-16" y="4" width="12" height="12" rx="2"/><rect x="4" y="4" width="12" height="12" rx="2"/></g>;
  }
}

export default function PremiumPackageWheel({
  title = "BALÍČKY",
  subtitle = "SOUČÁSTI",
  items = defaultItems,
  className,
}: PremiumPackageWheelProps) {
  return (
    <div className={[styles.wrapper, className].filter(Boolean).join(" ")}>
      <svg className={styles.svg} viewBox={VIEWBOX} role="img" aria-labelledby="premiumWheelTitle premiumWheelDesc" xmlns="http://www.w3.org/2000/svg">
        <title id="premiumWheelTitle">Balíčky a jejich součásti</title>
        <desc id="premiumWheelDesc">Prémiový kruhový diagram se šesti částmi balíčku a vysvětlujícími popisky.</desc>
        <defs>
          <linearGradient id="bgPanel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#edf2fb" />
            <stop offset="52%" stopColor="#e7edf9" />
            <stop offset="100%" stopColor="#dfe8f6" />
          </linearGradient>
          <radialGradient id="ambientGlow" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor="rgba(255,255,255,.94)" />
            <stop offset="58%" stopColor="rgba(214,227,255,.18)" />
            <stop offset="100%" stopColor="rgba(214,227,255,0)" />
          </radialGradient>
          <linearGradient id="ringSweepA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#857aff"/><stop offset="100%" stopColor="#53c7d7"/></linearGradient>
          <linearGradient id="ringSweepB" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#6d88ff"/><stop offset="100%" stopColor="#8b6eff"/></linearGradient>
          <linearGradient id="ringSweepC" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#4fc1d7"/><stop offset="100%" stopColor="#7b83ff"/></linearGradient>
          <linearGradient id="tipy" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#c2afff"/><stop offset="100%" stopColor="#6f6cf0"/></linearGradient>
          <linearGradient id="triky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#93b8ff"/><stop offset="100%" stopColor="#5777f1"/></linearGradient>
          <linearGradient id="metody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#8fd7f7"/><stop offset="100%" stopColor="#5d82e5"/></linearGradient>
          <linearGradient id="navody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#88e0e7"/><stop offset="100%" stopColor="#4f9fd7"/></linearGradient>
          <linearGradient id="prompty" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#b49cff"/><stop offset="100%" stopColor="#7962ea"/></linearGradient>
          <linearGradient id="priklady" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#d1a9eb"/><stop offset="100%" stopColor="#9b76da"/></linearGradient>
          <radialGradient id="nodeGloss" cx="34%" cy="26%" r="74%"><stop offset="0%" stopColor="rgba(255,255,255,.92)"/><stop offset="42%" stopColor="rgba(255,255,255,.20)"/><stop offset="100%" stopColor="rgba(255,255,255,0)"/></radialGradient>
          <radialGradient id="centerFill" cx="50%" cy="36%" r="72%"><stop offset="0%" stopColor="#ffffff"/><stop offset="62%" stopColor="#f5f8ff"/><stop offset="100%" stopColor="#e9eef8"/></radialGradient>
          <filter id="shadowSoft" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="22" stdDeviation="28" floodColor="#7b8dc7" floodOpacity=".16"/></filter>
          <filter id="shadowNode" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#7c8cc0" floodOpacity=".18"/><feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#ffffff" floodOpacity=".40"/></filter>
          <filter id="glowRing" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#7dafff" floodOpacity=".18"/></filter>
          <filter id="glowArrow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="1.6" floodColor="#7f96dc" floodOpacity=".22"/></filter>
          <marker id="arrowHead" markerWidth="10" markerHeight="10" refX="8.4" refY="5" orient="auto" markerUnits="strokeWidth"><path d="M1 1 L8.4 5 L1 9 Z" fill="#5f7098"/></marker>
        </defs>

        <rect className={styles.panel} x="12" y="12" width="1276" height="736" rx="34" fill="url(#bgPanel)" />
        <circle className={styles.backgroundGlow} cx="650" cy="380" r="290" fill="url(#ambientGlow)" />
        <circle className={styles.ringTrack} cx="650" cy="380" r="215" />
        <circle className={styles.ringGlass} cx="650" cy="380" r="215" />
        <path className={styles.ringSegmentA} d={createArcPath(650, 380, 215, -122, -58)} />
        <path className={styles.ringSegmentB} d={createArcPath(650, 380, 215, -2, 62)} />
        <path className={styles.ringSegmentC} d={createArcPath(650, 380, 215, 118, 182)} />
        <path className={styles.ringSegmentA} d={createArcPath(650, 380, 215, 58, 122)} />
        <path className={styles.ringSegmentB} d={createArcPath(650, 380, 215, 178, 242)} />
        <path className={styles.ringSegmentC} d={createArcPath(650, 380, 215, 238, 302)} />
        <circle className={styles.innerGuide} cx="650" cy="380" r="168" />

        <circle className={styles.centerDisc} cx="650" cy="380" r="112" />
        <circle className={styles.centerRingOuter} cx="650" cy="380" r="96" />
        <circle className={styles.centerRingInner} cx="650" cy="380" r="74" />
        <text className={styles.centerTitle} x="650" y="366" textAnchor="middle">{title}</text>
        <text className={styles.centerSubtitle} x="650" y="422" textAnchor="middle">{subtitle}</text>

        <g className={styles.arrowLayer} aria-hidden="true">
          {items.map((item) => {
            const { arrowStart, arrowEnd } = splitNodeGeometry(item);
            return (
              <path
                key={`arrow-${item.key}`}
                className={styles.arrow}
                d={`M ${arrowStart.x} ${arrowStart.y} L ${arrowEnd.x} ${arrowEnd.y}`}
                markerEnd="url(#arrowHead)"
              />
            );
          })}
        </g>

        {items.map((item) => {
          const { pos } = splitNodeGeometry(item);
          return (
            <g key={item.key} transform={`translate(${pos.x} ${pos.y})`}>
              <circle className={styles.nodeRing} r="78" />
              <circle className={styles.nodeBody} r="60" fill={`url(#${item.gradientId})`} />
              <circle className={styles.nodeShine} r="60" />
              <text className={styles.nodeLabel} x="0" y="-2" textAnchor="middle">{item.label}</text>
              <g transform="translate(0 24)">{renderIcon(item.icon)}</g>
            </g>
          );
        })}

        {items.map((item) => {
          const { pos } = splitNodeGeometry(item);
          const anchorX = item.calloutAnchor === "start" ? pos.x + NODE_OUTER * 0.92 : pos.x - NODE_OUTER * 0.92;
          const anchorY = pos.y + (item.label === "Tipy" || item.label === "Triky" || item.label === "Příklady" ? -NODE_OUTER * 0.58 : NODE_OUTER * 0.58);
          const midX = item.calloutAnchor === "start" ? anchorX + 34 : anchorX - 34;
          const endX = item.calloutAnchor === "start" ? item.calloutX - 18 : item.calloutX + 18;
          return (
            <g key={`callout-${item.key}`}>
              <path className={styles.calloutLine} d={`M ${anchorX} ${anchorY} L ${midX} ${anchorY} L ${endX} ${item.calloutY - 4}`} />
              <circle className={styles.calloutDot} cx={item.calloutAnchor === "start" ? item.calloutX - 10 : item.calloutX + 10} cy={item.calloutY - 3} r="3.6" />
              <text className={styles.calloutText} x={item.calloutX} y={item.calloutY} textAnchor={item.calloutAnchor}>
                {item.calloutLines.map((line, index) => (
                  <tspan key={line} x={item.calloutX} dy={index === 0 ? 0 : 16}>{line}</tspan>
                ))}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* Usage example:
import PremiumPackageWheel from "./PremiumPackageWheel";

export function PremiumPackageWheelExample() {
  return <PremiumPackageWheel />;
}
*/
