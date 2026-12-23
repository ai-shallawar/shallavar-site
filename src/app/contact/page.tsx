import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { EMAIL, PHONE, TEL, WHATSAPP } from "@/lib/site";
import { metadata as pageMetadata } from "./metadata";

export const metadata: Metadata = pageMetadata;

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Contact", "/contact"]])} />
      <header className="hd art reach t-sky">
        <div className="w">
          <div>
            <h1>Tell us what you want to build</h1>
            <p className="lead">Leave your number and we’ll call you back within 1 working day. The first 30-minute call is free.</p>
            <div className="det">
              <h3>Call us</h3>
              <a className="big" href={TEL}>{PHONE}</a>
              <h3>Message us</h3>
              <a className="big" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              <h3>Email us</h3>
              <a className="big" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
          <EnquiryForm full />
        </div>
      </header>
      <section className="sec">
        <div className="w story">
          <h2>We work online</h2>
          <div>
            <p>We’re based in Bangalore and work with clients across India. Message us anytime, we reply within 1 working day.</p>
            <p>Want to talk face to face? We can set up a video call or a meeting by appointment.</p>
          </div>
        </div>
      </section>
      <section className="sec t-navy">
        <div className="w">
          <h2>What you can count on</h2>
          <div className="list">
            <div><h3>One person to talk to</h3><p>A dedicated project manager from the first call to launch.</p></div>
            <div><h3>Clear pricing</h3><p>A fixed quote before we begin, with no hidden fees.</p></div>
            <div><h3>Help after launch</h3><p>Support and maintenance plans when you need them.</p></div>
            <div><h3>It belongs to you</h3><p>You own 100% of the source code.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
