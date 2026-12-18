"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/**
 * Counts a value like "11", "99.02%" or "1" up from zero when it scrolls into view.
 * Values that aren't a plain number (e.g. "ViT-B/16") are shown as-is.
 */
export function CountUp({ value, duration = 1.6 }: { value: string; duration?: number }) {
  const match = value.match(/^(\d+(?:\.(\d+))?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const target = match ? parseFloat(match[1]) : 0;
  const decimals = match?.[2]?.length ?? 0;
  const suffix = match?.[3] ?? "";
  const [shown, setShown] = useState(match && !reduce ? 0 : target);

  useEffect(() => {
    if (!match || !inView || reduce) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(v),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, target, duration]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref} className="tabular-nums">
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}
