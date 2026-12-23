import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import Butterfly from "@/components/Butterfly";
import CTA from "@/components/CTA";
import { metadata as pageMetadata } from "./metadata";

export const metadata: Metadata = pageMetadata;

const PRINCIPLES = [
  { title: "Quality over quantity", desc: "We’d rather ship one thing properly than ten things that are just okay." },
  { title: "No surprises", desc: "No hidden fees. Just honest work and clear communication." },
  { title: "Treat it like our own", desc: "We build every project with the care we’d want for ourselves." },
  { title: "Stay for the long term", desc: "We support, improve and grow your product with you after launch." },
];

const YEARS = [
  { year: "2024", text: "Shallavar begins, building websites and mobile apps." },
  { year: "2025", text: "We add UI/UX design, cloud deployment and support plans." },
  { year: "2026", text: "We focus on quality, openness and lasting partnerships." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["About", "/about"]])} />
      <header className="hd art t-sky">
        <div className="w">
          <div>
            <h1>We build things you’ll love</h1>
            <p className="lead">We’re a small, focused team that cares about the craft. Clean work, honest communication and solutions that solve real problems.</p>
            <div className="row">
              <Link className="btn" href="/contact">Let’s talk</Link>
              <Link className="btn alt" href="/services">See our services</Link>
            </div>
          </div>
          <Butterfly className="bigb" />
        </div>
      </header>
      <section className="sec">
        <div className="w story">
          <h2>It started with a simple question</h2>
          <div>
            <p>We noticed a pattern. Too many good products fail because they’re hard to use, slow, or built by a team the owner can’t trust.</p>
            <p>So we asked: what if the team building your product actually cared? What if design was the foundation, and not an afterthought?</p>
            <p>We started as a small team of developers and designers who believe great work comes from real partnership. Today we help businesses launch faster, look better and build systems that grow with them.</p>
          </div>
        </div>
      </section>
      <section className="sec t-navy">
        <div className="w">
          <h2>What we hold ourselves to</h2>
          <div className="list">
            {PRINCIPLES.map((p) => (
              <div key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec t-air">
        <div className="w">
          <h2>How far we’ve come</h2>
          <div className="years">
            {YEARS.map((y) => (
              <div key={y.year}>
                <b>{y.year}</b>
                <p>{y.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA text="Let’s discuss your project over a coffee or a call. No pressure and no hard sell." />
    </>
  );
}
