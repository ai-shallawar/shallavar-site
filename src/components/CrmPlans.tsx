import Link from "next/link";
import { CRM_PLANS } from "@/lib/crm";
import { rupees } from "@/lib/site";
import Money from "./Money";

/** The CRM's monthly plans. */
export default function CrmPlans({ href = "#demo" }: { href?: string }) {
  return (
    <>
      <div className="pk-row crm-pk">
        {CRM_PLANS.map((p, i) => (
          <article key={p.name} data-look={`CRM ${p.name}`} className={`pk pk${i}`}>
            <h3>{p.name}</h3>
            <b><Money text={rupees(p.price)} /></b>
            <p>a month. {p.best}</p>
            <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <Link className="btn" href={href} aria-label={`Book a free demo of the ${p.name} plan`}>Book a free demo</Link>
          </article>
        ))}
      </div>
      <p className="pk-note">You pay month by month, and nothing is charged automatically. GST is extra where it applies. For more than 10 people, ask us for a price.</p>
    </>
  );
}
