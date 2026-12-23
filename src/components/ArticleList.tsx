"use client";

import Link from "next/link";
import { useState } from "react";
import { ARTICLES, longDate } from "@/lib/site";

const TOPICS = ["All", ...new Set(ARTICLES.map((a) => a.category))];

export default function ArticleList() {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const found = ARTICLES.filter(
    (a) => (topic === "All" || a.category === topic) && `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(q),
  );

  return (
    <>
      <div className="find">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles" aria-label="Search articles" />
      </div>
      <div className="chips">
        {TOPICS.map((t) => (
          <button key={t} aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>
        ))}
      </div>
      {found.length ? (
        <div className="posts">
          {found.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`}>
              <div>
                <span>{a.category}</span>
                <time dateTime={a.date}>{longDate(a.date)}</time>
                <div>{a.read}</div>
              </div>
              <div>
                <h3>{a.title}</h3>
                <p>{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="lead" role="status">Nothing matches that yet. Try another word, or choose All.</p>
      )}
    </>
  );
}
