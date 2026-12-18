"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = { before: string; after: string; alt: string; sparkles?: [number, number][] };

// Two stacked images; the "after" layer is clipped from the divider rightward.
// Pointer events drive dragging (works with mouse + touch, incl. iOS);
// a visually hidden range input provides keyboard + screen-reader control.
export default function BeforeAfter({ before, after, alt, sparkles = [] }: Props) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  function moveTo(clientX: number) {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }

  return (
    <div
      ref={box}
      className="relative aspect-square overflow-hidden rounded-3xl shadow-xl select-none cursor-ew-resize touch-pan-y"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        moveTo(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={before} alt={`${alt} before cleaning`} fill sizes="(min-width: 768px) 50vw, 100vw" className="before-grime object-cover pointer-events-none" draggable={false} />
      <div className="grime-overlay absolute inset-0" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <Image src={after} alt={`${alt} after cleaning`} fill sizes="(min-width: 768px) 50vw, 100vw" className="after-glow object-cover pointer-events-none" draggable={false} />
        <div className="sheen absolute inset-0" />
        {sparkles.map(([x, y], i) => (
          <Sparkle key={i} x={x} y={y} i={i} />
        ))}
      </div>

      <span className="absolute left-3 top-3 rounded-full bg-charcoal/75 px-3 py-1 text-xs font-bold text-cream">Before</span>
      <span className="absolute right-3 top-3 rounded-full bg-teal/90 px-3 py-1 text-xs font-bold text-white">After ✨</span>

      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${alt} before and after cleaning`}
        className="peer sr-only"
      />
      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow" style={{ left: `${pos}%` }} />
      <div
        className="pointer-events-none absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-pink text-white shadow-lg peer-focus-visible:ring-4 peer-focus-visible:ring-aqua"
        style={{ left: `${pos}%` }}
        aria-hidden
      >
        ⇆
      </div>
    </div>
  );
}

// 4-point star. Size/timing vary by index so the twinkles never sync up.
function Sparkle({ x, y, i }: { x: number; y: number; i: number }) {
  const size = 22 + ((i * 7) % 4) * 5; // 22-37px
  const style = {
    left: `${x}%`,
    top: `${y}%`,
    width: size,
    height: size,
    "--delay": `${(i * 0.73) % 3}s`,
    "--dur": `${2.4 + ((i * 0.37) % 1.4)}s`,
  } as React.CSSProperties;
  return (
    <svg className="sparkle" style={style} viewBox="0 0 24 24" aria-hidden>
      <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
    </svg>
  );
}
