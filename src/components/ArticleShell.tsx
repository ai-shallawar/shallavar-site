import Link from "next/link";
import type { ReactNode } from "react";
import { ARTICLES, longDate, SERVICES } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/seo";
import CTA from "./CTA";
import JsonLd from "./JsonLd";

/** Header, structured data and closing links shared by every article. */
export default function ArticleShell({ slug, children }: { slug: string; children: ReactNode }) {
  const a = ARTICLES.find((x) => x.slug === slug)!;
  const org = { "@type": "Organization", name: "Shallavar Technologies", url: "https://shallavar.com" };
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    image: "https://shallavar.com/og.png",
    author: org,
    publisher: { ...org, logo: { "@type": "ImageObject", url: "https://shallavar.com/logo-full.png" } },
    datePublished: a.date,
    dateModified: a.date,
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://shallavar.com/insights/${slug}` },
  };
  return (
    <article>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema([["Insights", "/insights"], [a.title, `/insights/${slug}`]])} />
      <header className="hd long t-sky">
        <div className="w">
          <Link className="back" href="/insights">All articles</Link>
          <h1>{a.title}</h1>
          <p className="meta">
            {a.category}, <time dateTime={a.date}>{longDate(a.date)}</time>. {a.read}.
          </p>
        </div>
      </header>
      <div className="sec">
        <div className="w">
          <div className="art-body">{children}</div>
        </div>
      </div>
      <section className="sec t-air">
        <div className="w">
          <h2>What we can do for you</h2>
          <div className="links">{SERVICES.map((s) => <Link key={s.href} href={s.href}>{s.name}</Link>)}</div>
        </div>
      </section>
      <CTA />
    </article>
  );
}
