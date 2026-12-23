"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { setChosenPack } from "@/lib/enquiry-store";
import { PACKS, rupees, type PackKind } from "@/lib/site";

const ASK = {
  web: { noun: "website", unit: "Number of pages", max: 20, start: 8, steps: [5, 12], extra: "I want to sell, take bookings or have logins", extraPack: 2 },
  app: { noun: "app", unit: "Number of screens", max: 25, start: 6, steps: [6, 15], extra: "I need it on iPhone too", extraPack: 1 },
} as const;

/** Counts from the previous price to the new one. */
function Price({ value, plus }: { value: number; plus?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);

  useEffect(() => {
    const el = ref.current!;
    const from = shown.current;
    shown.current = value;
    if (from === value || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = rupees(value);
      return;
    }
    const start = performance.now();
    let raf = requestAnimationFrame(function step(t) {
      const e = Math.max(0, Math.min(1, (t - start) / 500));
      el.textContent = rupees(e < 1 ? Math.round((from + (value - from) * (1 - (1 - e) ** 3)) / 100) * 100 : value);
      if (e < 1) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <b>
      <span ref={ref}>{rupees(value)}</span>
      {plus && "+"}
    </b>
  );
}

/** Two questions that lead to the right package. */
export default function PriceEstimator() {
  const [kind, setKind] = useState<PackKind>("web");
  const [size, setSize] = useState<Record<PackKind, number>>({ web: ASK.web.start, app: ASK.app.start });
  const [extra, setExtra] = useState<Record<PackKind, boolean>>({ web: false, app: false });
  const ask = ASK[kind];
  const n = size[kind];
  const bySize = n <= ask.steps[0] ? 0 : n <= ask.steps[1] ? 1 : 2;
  const pack = PACKS[kind][Math.max(bySize, extra[kind] ? ask.extraPack : 0)];

  return (
    <div className="est">
      <div>
        <div className="seg">
          <button aria-pressed={kind === "web"} onClick={() => setKind("web")}>Website</button>
          <button aria-pressed={kind === "app"} onClick={() => setKind("app")}>Mobile app</button>
        </div>
        <label className="f">
          {ask.unit} <output>{n === ask.max ? `${n} or more` : n}</output>
          <input type="range" min={1} max={ask.max} value={n} onChange={(e) => setSize({ ...size, [kind]: +e.target.value })} />
        </label>
        <label className="ck">
          <input type="checkbox" checked={extra[kind]} onChange={(e) => setExtra({ ...extra, [kind]: e.target.checked })} />
          {ask.extra}
        </label>
      </div>
      <div className="res" aria-live="polite">
        <h3>{pack.name} fits you</h3>
        <Price value={pack.price} plus={pack.from} />
        <ul key={kind + pack.name}>{pack.points.map((f) => <li key={f}>{f}</li>)}</ul>
        <Link className="btn" href="/contact" onClick={() => setChosenPack(`${pack.name} ${ask.noun}`)}>Get this quote</Link>
      </div>
    </div>
  );
}
