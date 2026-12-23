import type { ComponentType, SVGProps } from "react";
import type { PackKind, Plan } from "@/lib/site";
import { WHATSAPP } from "@/lib/site";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import Link from "next/link";
import CTA from "./CTA";
import JsonLd from "./JsonLd";
import Packages from "./Packages";
import PricingGrid from "./PricingGrid";
import Scene, { type SceneName } from "./Scene";

const THEMES: Record<string, { tone: string; scene: SceneName }> = {
  web: { tone: "t-sky", scene: "web" },
  mobile: { tone: "t-blue", scene: "mobile" },
  design: { tone: "t-pink", scene: "design" },
  cloud: { tone: "t-navy", scene: "cloud" },
  dashboard: { tone: "t-sky", scene: "web" },
  support: { tone: "t-sky", scene: "support" },
};

export type ServicePageProps = {
  theme: "web" | "mobile" | "design" | "cloud" | "dashboard" | "support";
  /** Service name and address, for search engines. */
  name?: string;
  path?: string;
  heroTitle: string;
  heroSubtitle: string;
  featuresTitle: string;
  featuresSubtitle: string;
  features: { icon?: ComponentType<SVGProps<SVGSVGElement>>; title: string; desc: string }[];
  techTitle: string;
  techStack: string[];
  pricingTitle: string;
  pricingSubtitle: string;
  /** Plans to show, or a package kind to show the shared packages. */
  pricing: Plan[] | PackKind;
  ctaTitle: string;
  ctaSubtitle: string;
};

export default function ServicePage(p: ServicePageProps) {
  const { tone, scene } = THEMES[p.theme];
  return (
    <>
      {p.name && p.path && (
        <>
          <JsonLd data={serviceSchema(p.name, p.heroSubtitle, p.path, typeof p.pricing === "string" ? p.pricing : undefined)} />
          <JsonLd data={breadcrumbSchema([["Services", "/services"], [p.name, p.path]])} />
        </>
      )}
      <header className={`hd art ${tone}`}>
        <div className="w">
          <div>
            <h1>{p.heroTitle}</h1>
            <p className="lead">{p.heroSubtitle}</p>
            <div className="row">
              <Link className={tone === "t-pink" ? "btn alt" : "btn"} href="/contact">Get a free quote</Link>
              {tone !== "t-pink" && <a className="btn alt" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>}
            </div>
          </div>
          <div className="sc">
            <Scene name={scene} />
          </div>
        </div>
      </header>
      <section className="sec">
        <div className="w">
          <h2>{p.featuresTitle}</h2>
          <p className="lead">{p.featuresSubtitle}</p>
          <div className="list">
            {p.features.map((f) => (
              <div key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec t-air">
        <div className="w">
          <h2>{p.techTitle}</h2>
          <ul className="tech">{p.techStack.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <h2>{p.pricingTitle}</h2>
          <p className="lead">{p.pricingSubtitle}</p>
          {typeof p.pricing === "string" ? <Packages only={p.pricing} /> : <PricingGrid plans={p.pricing} />}
        </div>
      </section>
      <CTA title={p.ctaTitle} text={p.ctaSubtitle} />
    </>
  );
}
