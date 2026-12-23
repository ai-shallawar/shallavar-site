"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { BUTTERFLY, BUTTERFLY_VIEWBOX, HINGE } from "@/lib/butterfly";

const wing = (open: number) =>
  `translate(1690px, 3500px) rotate(${HINGE}deg) scale(1, ${open}) rotate(${-HINGE}deg) translate(-1690px, -3500px)`;

/** The logo flaps once when the site opens, flutters on hover, and flies a loop around the name when clicked. */
export default function HeaderLogo({ onClick }: { onClick: () => void }) {
  const bug = useRef<SVGSVGElement>(null);
  const name = useRef<HTMLSpanElement>(null);
  const flying = useRef(false);

  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const flap = (beats: number, beat: number) =>
    bug.current!.firstElementChild!.animate([{ transform: wing(1) }, { transform: wing(0.3) }, { transform: wing(1) }], {
      duration: beat,
      iterations: beats,
      easing: "ease-in-out",
    });

  useEffect(() => {
    if (calm()) return;
    const hello = setTimeout(() => flap(2, 420), 900);
    return () => clearTimeout(hello);
  }, []);

  const flutter = () => {
    if (!flying.current && !calm()) flap(2, 320);
  };

  const fly = () => {
    onClick();
    if (location.pathname === "/") scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" });
    if (flying.current || calm()) return;
    flying.current = true;
    const end = name.current!.offsetWidth + 29; // level with the last letter
    const far = end + 36;
    const time = 1900;
    flap(14, time / 14);
    // Up and over the name, round its far end, back underneath, then settle
    const at = (x: number, y: number, turn: number, face = 1, size = 1) => ({
      transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${face * size}, ${size})`,
    });
    bug.current!.animate(
      [
        { ...at(0, 0, 0), offset: 0 },
        { ...at(4, 5, 8, 1, 0.94), offset: 0.07 },
        { ...at(end * 0.32, -9, -20, 1, 0.9), offset: 0.2 },
        { ...at(end * 0.78, -9, 0, 1, 0.9), offset: 0.34 },
        { ...at(end + 20, -6, 12, 1, 0.92), offset: 0.44 },
        { ...at(far, 8, 38, 1, 0.94), offset: 0.51 },
        { ...at(far - 6, 24, 24, -1, 0.96), offset: 0.57 },
        { ...at(end, 33, 6, -1, 0.98), offset: 0.66 },
        { ...at(end * 0.45, 34, 2, -1, 1), offset: 0.77 },
        { ...at(6, 22, 14, -1, 1.04), offset: 0.88 },
        { ...at(-3, -5, -6, 1, 1.04), offset: 0.95 },
        { ...at(0, 0, 0), offset: 1 },
      ],
      { duration: time, easing: "linear" },
    ).onfinish = () => {
      flying.current = false;
    };
  };

  return (
    <Link className="logo" href="/" onClick={fly} onPointerEnter={(e) => e.pointerType === "mouse" && flutter()}>
      <svg ref={bug} className="bug" viewBox={BUTTERFLY_VIEWBOX} aria-hidden="true">
        <g>{BUTTERFLY.slice(0, 2).map(([fill, d], i) => <path key={i} fill={fill} d={d} />)}</g>
        <g>{BUTTERFLY.slice(2).map(([fill, d], i) => <path key={i} fill={fill} d={d} />)}</g>
      </svg>
      <span ref={name}>Shallavar</span>
    </Link>
  );
}
