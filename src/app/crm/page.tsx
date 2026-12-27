import Image from "next/image";
import Link from "next/link";
import CrmFit from "@/components/CrmFit";
import CrmPlans from "@/components/CrmPlans";
import CrmTour from "@/components/CrmTour";
import EnquiryForm from "@/components/EnquiryForm";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { CRM_FAQS, CRM_FEATURES, CRM_NEED, CRM_PLANS, CRM_URL } from "@/lib/crm";
import { breadcrumbSchema, faqSchema, pageMeta, serviceSchema, SITE_URL } from "@/lib/seo";
import { PHONE, TEL } from "@/lib/site";

const DESCRIPTION = "A simple CRM for small teams in India. Keep every enquiry in one list, reply on WhatsApp and never miss a follow-up. From ₹999 a month. Book a free demo.";

export const metadata = pageMeta({
  path: "/crm",
  title: "Shallavar CRM | Simple WhatsApp CRM for Small Businesses",
  description: DESCRIPTION,
  keywords: ["simple CRM for small business", "WhatsApp CRM India", "lead management software Bangalore", "CRM for interior designers", "CRM for clinics"],
});

const OFFERS = CRM_PLANS.map((p) => ({
  "@type": "Offer",
  name: p.name,
  description: `Up to ${p.people} people`,
  url: `${SITE_URL}/crm#price`,
  priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "INR", price: p.price, unitText: "month", valueAddedTaxIncluded: false },
}));

export default function CrmPage() {
  return (
    <>
      <JsonLd data={{ ...serviceSchema("Shallavar CRM", DESCRIPTION, "/crm"), offers: OFFERS }} />
      <JsonLd data={breadcrumbSchema([["CRM", "/crm"]])} />
      <JsonLd data={faqSchema(CRM_FAQS)} />
      <header className="hd art t-sky">
        <div className="w">
          <div>
            <h1>Know who to message next</h1>
            <p className="lead">Shallavar CRM keeps every enquiry in one list, writes the WhatsApp message, and reminds you to follow up. Made for small teams, on phone and computer.</p>
            <div className="row">
              <a className="btn" href="#demo">Book a free demo</a>
              <a className="btn alt" href={`${CRM_URL}/login`}>Sign in</a>
            </div>
          </div>
          <div className="crm-hero">
            <Image src="/crm/today.jpg" alt="The CRM’s Home screen, with today’s enquiries and follow-ups" width={1600} height={1000} sizes="(max-width: 900px) 100vw, 640px" preload />
            <Image src="/crm/message-phone.jpg" alt="A ready WhatsApp message on a phone" width={780} height={1600} sizes="200px" />
          </div>
        </div>
      </header>
      <section className="sec">
        <div className="w">
          <h2>From first enquiry to closed deal</h2>
          <CrmTour />
        </div>
      </section>
      <section className="sec t-air">
        <div className="w">
          <h2>It speaks your business</h2>
          <p className="lead">Pick your kind of business to see the messages it starts with.</p>
          <CrmFit />
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <h2>What you get</h2>
          <div className="list">
            {CRM_FEATURES.map((f) => (
              <div key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
          <p className="links"><Link href="/terms#crm">Read the CRM terms</Link><Link href="/privacy#crm">How we keep CRM data</Link></p>
        </div>
      </section>
      <section className="sec t-air" id="price">
        <div className="w">
          <h2>Simple monthly prices</h2>
          <CrmPlans />
        </div>
      </section>
      <FAQ title="Before you ask" items={CRM_FAQS} />
      <section className="sec con" id="demo">
        <div className="w">
          <div>
            <h2>See it with your kind of business</h2>
            <p>Leave your number and we’ll call you to fix a time. The demo is free. Or call us now:</p>
            <a className="big" href={TEL}>{PHONE}</a>
          </div>
          <EnquiryForm need={CRM_NEED} button="Book a free demo" />
        </div>
      </section>
    </>
  );
}
