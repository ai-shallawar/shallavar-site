import type { CSSProperties } from "react";
import { BUTTERFLY, BUTTERFLY_VIEWBOX } from "@/lib/butterfly";

/** Defines the logo once per page; <Butterfly /> then reuses it. */
export function ButterflySymbol() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="bf" viewBox={BUTTERFLY_VIEWBOX}>
        {BUTTERFLY.map(([fill, d], i) => (
          <path key={i} fill={fill} d={d} />
        ))}
      </symbol>
    </svg>
  );
}

export default function Butterfly({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden="true">
      <use href="#bf" />
    </svg>
  );
}
