import Link from "next/link";
import { PHONE, TEL } from "@/lib/site";

export default function CTA({
  title = "Tell us what you want to build",
  text = "Talk it through with us for free. You get a clear plan and a fixed price before anything starts.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="sec t-pink">
      <div className="w cta">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="row">
          <Link className="btn" href="/contact">Get a free quote</Link>
          <a className="btn ln" href={TEL}>Call {PHONE}</a>
        </div>
      </div>
    </section>
  );
}
