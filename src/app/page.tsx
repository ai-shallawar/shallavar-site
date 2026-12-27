import { faqSchema, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import CrmTour from "@/components/CrmTour";
import EnquiryForm from "@/components/EnquiryForm";
import FAQ from "@/components/FAQ";
import FlightPath from "@/components/FlightPath";
import Money from "@/components/Money";
import Packages from "@/components/Packages";
import PaperStory from "@/components/PaperStory";
import ServiceFold from "@/components/ServiceFold";
import Work from "@/components/Work";
import { EMAIL, FAQS, PHONE, TEL } from "@/lib/site";

export const metadata = pageMeta({
  path: "/",
  title: "Shallavar | Website and App Development in Bangalore",
  description:
    "Shallavar designs and builds fast websites and mobile apps for businesses in Bangalore. Websites from ₹19,999, apps from ₹79,999. Call +91 94821 37212.",
  keywords: ["website development Bangalore", "mobile app development Bangalore", "web design company Bangalore", "app developers Bangalore", "Shallavar Technologies"],
});

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />
      <PaperStory />
      <section className="sec" id="services">
        <div className="w">
          <h2>What we can build for you</h2>
          <ServiceFold />
        </div>
      </section>
      <section className="sec work" id="work">
        <div className="w">
          <h2>Open them and look around</h2>
          <p className="lead">Pick your kind of business and open a sample website we made for it, on your phone too. Eco Plants Group is a real business, and its website is live.</p>
          <Work />
        </div>
      </section>
      <section className="sec" id="crm">
        <div className="w">
          <h2>Then look after the people who enquire</h2>
          <p className="lead">Shallavar CRM is our own app for small teams. It keeps every enquiry in one list, with the WhatsApp message ready to send. <Money text="From ₹999 a month." /></p>
          <CrmTour />
          <div className="row ct-go">
            <Link className="btn" href="/crm#demo">Book a free demo</Link>
            <Link className="btn air" href="/crm">See the CRM</Link>
          </div>
        </div>
      </section>
      <section className="sec proc" id="process">
        <div className="w">
          <h2>From first call to launch day</h2>
          <FlightPath />
        </div>
      </section>
      <section className="sec" id="pricing">
        <div className="w">
          <h2>Pick how far you want to go</h2>
          <p className="lead">Three packages for websites and three for apps. The price is fixed before we start.</p>
          <Packages quoteHref="#contact" />
        </div>
      </section>
      <div className="t-air">
        <FAQ items={FAQS} />
      </div>
      <section className="sec con" id="contact">
        <div className="w">
          <div>
            <h2>Tell us what you want to build</h2>
            <p>Leave your number and we’ll call you back. Or reach us directly:</p>
            <a className="big" href={TEL}>{PHONE}</a>
            <a className="big" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
