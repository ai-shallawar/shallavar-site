import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import CTA from "@/components/CTA";
import FlightPath from "@/components/FlightPath";
import ServiceFold from "@/components/ServiceFold";

export const metadata = pageMeta({
  path: "/services",
  title: "Web, App, Design and Cloud Services in Bangalore | Shallavar",
  description:
    "Websites, mobile apps, UI/UX design, cloud hosting and support from one Bangalore team. Take one part, or let us handle all of it.",
  keywords: ["web development services Bangalore", "mobile app services Bangalore", "IT services Bangalore"],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Services", "/services"]])} />
      <header className="hd t-air">
        <div className="w">
          <h1>From the first sketch to years of support</h1>
          <p className="lead">Design, websites, apps, hosting and help after launch. Take one part, or let us handle all of it.</p>
        </div>
      </header>
      <section className="sec">
        <div className="w">
          <h2>What we can build for you</h2>
          <ServiceFold />
        </div>
      </section>
      <section className="sec proc">
        <div className="w">
          <h2>From first call to launch day</h2>
          <FlightPath />
        </div>
      </section>
      <CTA />
    </>
  );
}
