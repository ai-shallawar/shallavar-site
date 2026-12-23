import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import type { Metadata } from "next";
import ArticleList from "@/components/ArticleList";
import CTA from "@/components/CTA";
import { metadata as pageMetadata } from "./metadata";

export const metadata: Metadata = pageMetadata;

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Insights", "/insights"]])} />
      <header className="hd t-sky">
        <div className="w">
          <h1>Notes from our workbench</h1>
          <p className="lead">What we’ve learned about design, websites, apps and hosting, written for people who run a business.</p>
        </div>
      </header>
      <section className="sec">
        <div className="w">
          <h2 className="sr">All articles</h2>
          <ArticleList />
        </div>
      </section>
      <CTA />
    </>
  );
}
