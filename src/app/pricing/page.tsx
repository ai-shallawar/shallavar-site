import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import PriceEstimator from "@/components/PriceEstimator";
import Packages from "@/components/Packages";
import { FAQS } from "@/lib/site";

export const metadata = pageMeta({
  path: "/pricing",
  title: "Website and App Development Cost in Bangalore | Shallavar",
  description:
    "See what a website or mobile app costs before you call. Websites from ₹19,999 and apps from ₹79,999, with a fixed quote before work begins.",
  keywords: ["website cost Bangalore", "app development cost Bangalore", "web development pricing India"],
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Pricing", "/pricing"]])} />
      <header className="hd t-sky">
        <div className="w">
          <h1>Know the price before you call</h1>
          <p className="lead">Pick what you need and see where the price starts. You get a fixed quote before any work begins.</p>
        </div>
      </header>
      <section className="sec">
        <div className="w">
          <h2>Which package fits you?</h2>
          <PriceEstimator />
        </div>
      </section>
      <section className="sec t-air">
        <div className="w">
          <h2>All packages</h2>
          <Packages />
        </div>
      </section>
      <FAQ items={FAQS.slice(0, 5)} />
      <CTA title="Not sure yet? Ask us" text="Tell us your idea on a free 30-minute call. We’ll say which package you need, and what you don’t." />
    </>
  );
}
