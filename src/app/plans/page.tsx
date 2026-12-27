import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Packages from "@/components/Packages";

export const metadata = pageMeta({
  path: "/plans",
  title: "Website and App Packages in Bangalore | Shallavar",
  description:
    "Compare First Fold, Full Fold and Flight: three clear packages for websites and mobile apps, with everything each one includes and how we work.",
  keywords: ["website packages Bangalore", "app development packages", "affordable website Bangalore"],
});

const STEPS = [
  { title: "Free call, 30 minutes", desc: "We learn about your business, your goals and your timeline." },
  { title: "Your proposal", desc: "You get a clear scope, a timeline and a fixed price. No surprises." },
  { title: "We build, you review", desc: "Regular updates with changes included, so you stay in control." },
  { title: "Launch and support", desc: "We don’t disappear after delivery. Every package includes free maintenance, up to 3 months." },
];

const PLAN_FAQS = [
  { q: "What if I’m not sure which package fits?", a: "That’s fine. Book a free 30-minute call and we’ll tell you what you need, and what you don’t." },
  { q: "Do you work with businesses outside Bangalore?", a: "Yes, we work remotely across India. We meet on Google Meet or WhatsApp." },
  { q: "What if my project doesn’t fit a package?", a: "We quote every project individually after understanding your needs. These packages are starting points." },
];

export default function PlansPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Packages", "/plans"]])} />
      <header className="hd t-air">
        <div className="w">
          <h1>One sheet of paper, folded three ways</h1>
          <p className="lead">Every project is different, but you should have a clear starting point before we talk. We give you an exact quote after a free 30-minute call.</p>
        </div>
      </header>
      <section className="sec">
        <div className="w">
          <h2>Three packages, clear prices</h2>
          <Packages />
        </div>
      </section>
      <section className="sec t-navy">
        <div className="w">
          <h2>How we work with you</h2>
          <div className="list">
            {STEPS.map((s) => (
              <div key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FAQ items={PLAN_FAQS} />
      <CTA />
    </>
  );
}
