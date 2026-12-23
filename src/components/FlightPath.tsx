"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  { name: "Discover", text: "You tell us your goals. We agree on what to build and what it costs." },
  { name: "Design", text: "You see every screen before we write any code." },
  { name: "Build", text: "We develop it and share a private link so you can follow along." },
  { name: "Test", text: "We check it on phones, tablets and computers." },
  { name: "Launch", text: "It goes live on your domain, and we keep watch." },
];

/** The process, drawn as the butterfly's flight. The travelling butterfly follows data-bug. */
export default function FlightPath() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fly = box.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [dotted, solid] = [...fly.querySelectorAll("path")] as SVGPathElement[];
    const steps = [...fly.querySelectorAll("li")];
    let length = 0;
    let stops: number[] = [];

    const move = () => {
      if (!length) return;
      const r = fly.getBoundingClientRect();
      const k = still ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.12)));
      const at = k * length;
      const p = dotted.getPointAtLength(at);
      solid.style.strokeDashoffset = String(length - at);
      fly.dataset.bug = `${p.x},${p.y}`;
      steps.forEach((s, i) => s.classList.toggle("on", at >= stops[i] - 3));
    };

    const route = () => {
      const f = fly.getBoundingClientRect();
      const stacked = innerWidth <= 900;
      const dots = steps.map((s) => {
        const r = s.querySelector(".dot")!.getBoundingClientRect();
        return [r.left + r.width / 2 - f.left, r.top + r.height / 2 - f.top];
      });
      let d = `M${dots[0]}`;
      stops = [0];
      for (let i = 1; i < dots.length; i++) {
        const [a, b] = [dots[i - 1], dots[i]];
        const midX = (a[0] + b[0]) / 2;
        const midY = (a[1] + b[1]) / 2;
        d += stacked ? `C${a[0]},${midY} ${b[0]},${midY} ${b}` : `C${midX},${a[1]} ${midX},${b[1]} ${b}`;
        dotted.setAttribute("d", d);
        stops.push(dotted.getTotalLength());
      }
      solid.setAttribute("d", d);
      length = dotted.getTotalLength();
      solid.style.strokeDasharray = String(length);
      move();
    };

    const observer = new ResizeObserver(route);
    observer.observe(fly);
    addEventListener("scroll", move, { passive: true });
    return () => {
      observer.disconnect();
      removeEventListener("scroll", move);
    };
  }, []);

  return (
    <div className="fly" ref={box}>
      <svg aria-hidden="true">
        <path fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
        <path fill="none" stroke="#16325b" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <ol>
        {STEPS.map((s) => (
          <li key={s.name}>
            <i className="dot" />
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
