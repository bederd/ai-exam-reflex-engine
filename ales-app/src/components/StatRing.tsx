import { useEffect, useRef, useState } from "react";
import { zoneColor } from "../data/types";

// Hero skor halkası: yüklenince yay dolar + ortadaki sayı sayar.
export function StatRing({
  value,
  verdict,
  delta,
}: {
  value: number;
  verdict: string;
  delta: string;
}) {
  const [n, setN] = useState(0);
  const [offset, setOffset] = useState(1);
  const raf = useRef(0);

  const R = 96;
  const C = 2 * Math.PI * R;
  const zone = value / 100;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(value);
      setOffset(1 - value / 100);
      return;
    }
    const dur = 900;
    let start = 0;
    const step = (t: number) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * ease));
      setOffset(1 - (value / 100) * ease);
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [value]);

  return (
    <div className="ring-wrap">
      <svg width="220" height="220" viewBox="0 0 220 220">
        <circle cx="110" cy="110" r={R} fill="none" stroke="var(--structural)" strokeWidth="12" />
        <circle
          cx="110"
          cy="110"
          r={R}
          fill="none"
          stroke={zoneColor(zone)}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * offset}
          transform="rotate(-90 110 110)"
        />
      </svg>
      <div className="ring-center">
        <span className="num">{n}</span>
        <span className="cap">{verdict}</span>
        <span className="score-delta mono">{delta}</span>
      </div>
    </div>
  );
}
