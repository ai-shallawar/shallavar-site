import Link from "next/link";
import type { Plan } from "@/lib/site";
import Money from "./Money";

/** Plans as sheets of paper with a folded corner. */
export default function PricingGrid({ plans }: { plans: Plan[] }) {
  return (
    <div className="sheets">
      {plans.map((p) => (
        <div key={p.name} className={p.popular ? "sheet top1" : "sheet"}>
          {p.popular && <p className="pop">Most popular</p>}
          <h3>{p.name}</h3>
          {p.desc && <p>{p.desc}</p>}
          <b><Money text={p.price} /></b>
          <ul>{p.features.map((f) => <li key={f}><Money text={f} /></li>)}</ul>
          <Link className={p.popular ? "btn" : "btn alt"} href="/contact" aria-label={`Get a quote for ${p.name}`}>Get a quote</Link>
        </div>
      ))}
    </div>
  );
}
