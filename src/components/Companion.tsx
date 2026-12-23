"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { BUTTERFLY, BUTTERFLY_VIEWBOX } from "@/lib/butterfly";

/** Angle of the wing hinge in the logo artwork. */
const HINGE = (Math.atan2(2220 - 3500, 2730 - 1690) * 180) / Math.PI;

/** A clear spot after a heading's last line: past the longer line above it, or tucked under that line when there's no room. */
const endOf = (el: Element, size: number) => {
  const range = document.createRange();
  range.selectNodeContents(el);
  const lines = [...range.getClientRects()];
  if (!lines.length) return [0, 0];
  const end = lines[lines.length - 1];
  const right = Math.max(...lines.slice(-2).map((r) => r.right));
  return right + size * 1.05 > innerWidth && end.right < right ? [end.right, end.top + end.height * 0.62] : [right, end.top];
};

/** The butterfly that leaves the paper story and lands beside each heading. */
export default function Companion() {
  const ref = useRef<SVGSVGElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const svg = ref.current!;
    const wings = svg.querySelector<SVGGElement>(".wings")!;
    const paths = [...svg.querySelectorAll("path")];
    const home = document.getElementById("home");
    const flight = document.querySelector<HTMLElement>(".fly");
    const headings = [...document.querySelectorAll("main .hd, main .sec")].flatMap((s) => {
      const h2 = s.querySelector("h1, h2");
      return h2 && !s.contains(flight) ? [{ section: s, h2, dark: s.matches(".t-navy,.t-blue,.t-pink,.work,.con") }] : [];
    });
    let raf = 0, last = 0, x = 0, y = 0, vx = 0, vy = 0, size = 1, facing = 1, phase = 0;
    let visible = false;
    let light = false;

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.04, (t - last) / 1000 || 0.016);
      last = t;
      const h = innerHeight;
      const mobile = innerWidth <= 900;
      const z = svg.clientWidth || 76;

      const start = home?.getBoundingClientRect();
      const show = start ? start.bottom < h * 0.52 : headings.length > 0;
      if (show !== visible) {
        visible = show;
        svg.style.visibility = show ? "visible" : "hidden";
        if (show) {
          x = start ? start.left + start.width / 2 : innerWidth + 60;
          y = start ? Math.max(90, start.bottom - h * 0.42) : h * 0.4;
          vx = 0;
          vy = -160;
          size = start ? (mobile ? 3.4 : 5) : 1;
        }
      }
      if (!visible) return;

      let toX = innerWidth + z;
      let toY = h * 0.3;
      let dark = false;
      const f = flight?.getBoundingClientRect();
      if (f && f.top < h * 0.8 && f.bottom > h * 0.22) {
        const [bx, by] = (flight!.dataset.bug ?? "0,0").split(",").map(Number);
        toX = f.left + bx;
        toY = f.top + by - z * 0.34;
      } else {
        let best = Infinity;
        for (const { section, h2, dark: d } of headings) {
          const b = section.getBoundingClientRect();
          if (b.top > h * 0.85 || b.bottom < h * 0.25) continue;
          const [right, top] = endOf(h2, z);
          // Go to the heading being read; if none is in view, stay with the section on screen
          const inView = top >= 40 && top < h * 0.8;
          const score = inView ? Math.abs(top - h * 0.3) : 1e4 + Math.abs(b.top);
          if (score >= best) continue;
          best = score;
          // Once the heading has scrolled away, wait at the edge instead of over the text
          toX = inView ? Math.min(innerWidth - z * 0.5, right + z * 0.55) : innerWidth - z * 0.2;
          toY = top + 2;
          dark = d;
        }
        toY = Math.max(toY, 70 + z * 0.55);
      }

      const dx = toX - x;
      const dy = toY - y;
      const distance = Math.hypot(dx, dy);
      const hurry = Math.min(1, distance / 90);
      vx += (dx * 13 - vx * 5.2) * dt;
      vy += (dy * 13 - vy * 5.2) * dt;
      x += vx * dt;
      y += vy * dt;
      size += (1 - size) * Math.min(1, dt * 2.2);
      if (Math.abs(vx) > 60) facing = vx > 0 ? 1 : -1;
      else if (distance < 20) facing = 1;
      phase += dt * (3 + hurry * 24);

      if (dark !== light) {
        light = dark;
        paths.forEach((p, i) => (p.style.fill = dark ? (i === 1 ? "#8fc9f7" : "#fff") : ""));
      }
      const wing = 0.62 + 0.38 * Math.cos(phase);
      const bob = Math.sin(t / 160) * 7 * hurry;
      const tilt = Math.max(-28, Math.min(28, vy * 0.05));
      wings.setAttribute("transform", `translate(1690 3500) rotate(${HINGE}) scale(1 ${wing}) rotate(${-HINGE}) translate(-1690 -3500)`);
      svg.style.transform = `translate(${x - z / 2}px,${y - z / 2 + bob}px) rotate(${tilt}deg) scale(${facing * size},${size})`;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      svg.style.visibility = "hidden";
      paths.forEach((p) => (p.style.fill = ""));
    };
  }, [pathname]);

  return (
    <svg id="fr" ref={ref} viewBox={BUTTERFLY_VIEWBOX} aria-hidden="true">
      <g className="wings">{BUTTERFLY.slice(0, 2).map(([c, d], i) => <path key={i} fill={c} d={d} />)}</g>
      <g>{BUTTERFLY.slice(2).map(([c, d], i) => <path key={i} fill={c} d={d} />)}</g>
    </svg>
  );
}
