"use client";

import Link from "next/link";
import { useState } from "react";
import { setChosenPack } from "@/lib/enquiry-store";
import { PACK_SCOPE, PACKS, packPrice, type PackKind } from "@/lib/site";
import Butterfly from "./Butterfly";

const KINDS: { kind: PackKind; label: string; noun: string }[] = [
  { kind: "web", label: "Website", noun: "website" },
  { kind: "app", label: "Mobile app", noun: "app" },
];

/** The same sheet of paper, folded further in each package. */
const ART = [
  <svg key="0" viewBox="0 0 120 90" aria-hidden="true">
    <path fill="#fff" d="M18 6h84v56L80 84H18z" />
    <path fill="#4192d9" d="M102 62 80 84V62z" />
    <path fill="none" stroke="#16325b" strokeWidth="4" strokeLinecap="round" d="M32 26h44M32 40h56M32 54h30" />
  </svg>,
  <svg key="1" viewBox="0 0 120 90" aria-hidden="true">
    <path fill="#fff" d="M8 14 42 4v72L8 86z" />
    <path fill="#8fc9f7" d="M42 4l36 10v72L42 76z" />
    <path fill="#fff" d="M78 14 112 4v72L78 86z" />
    <path fill="none" stroke="#d9265a" strokeWidth="5" strokeLinecap="round" d="M17 34l16-5M17 48l16-5M87 34l16-5M87 48l16-5" />
  </svg>,
  <Butterfly key="2" />,
];

/** Website and app packages. Pass `only` to show one kind without the switch. */
export default function Packages({ only, quoteHref = "/contact" }: { only?: PackKind; quoteHref?: string }) {
  const [picked, setPicked] = useState<PackKind>(only ?? "web");
  const kind = only ?? picked;
  const { noun } = KINDS.find((k) => k.kind === kind)!;

  return (
    <div className="packs">
      {!only && (
        <div className="seg">
          {KINDS.map((k) => (
            <button key={k.kind} aria-pressed={k.kind === kind} onClick={() => setPicked(k.kind)}>
              {k.label}
            </button>
          ))}
        </div>
      )}
      <div className="pk-row" key={kind}>
        {PACKS[kind].map((p, i) => (
          <article key={p.name} className={`pk pk${i}`}>
            <div className="pk-art">{ART[i]}</div>
            <p className="pk-lv">{p.level}</p>
            <h3>{p.name}</h3>
            <b>{packPrice(p)}</b>
            <p>{p.best}</p>
            <ul>
              {p.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link className="btn" href={quoteHref} onClick={() => setChosenPack(`${p.name} ${noun}`)} aria-label={`Choose ${p.name} ${noun}`}>
              Choose {p.name}
            </Link>
          </article>
        ))}
      </div>
      <details className="cmp">
        <summary>See everything each package includes</summary>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th scope="col">What you get</th>
                {PACKS[kind].map((p) => (
                  <th key={p.name} scope="col">{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PACK_SCOPE[kind].map(([what, ...cells]) => (
                <tr key={what}>
                  <th scope="row">{what}</th>
                  {cells.map((c, i) => (
                    <td key={i} className={c === "No" ? "no" : undefined}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      <p className="pk-note">
        {kind === "web"
          ? "Your domain name and any paid hosting are bought in your name, at cost. GST is extra where it applies."
          : "Google charges $25 once and Apple charges $99 a year for a store account in your name. Paid services such as SMS and maps are at cost. GST is extra where it applies."}
      </p>
    </div>
  );
}
