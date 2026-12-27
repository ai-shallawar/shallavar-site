import { longDate } from "@/lib/site";
import { LEGAL_VERSION, type LegalSection } from "@/lib/legal/shared";

/** A long legal page: numbered parts, with a list of them to jump from. On small screens the list starts closed. */
export default function LegalPage({ title, lead, sections }: { title: string; lead: string; sections: LegalSection[] }) {
  const list = <ol>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol>;
  return (
    <>
      <header className="hd t-air">
        <div className="w">
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          <p className="legal-date">Last updated {longDate(LEGAL_VERSION)}</p>
        </div>
      </header>
      <section className="sec">
        <div className="w legal">
          <nav aria-label="Parts of this page">
            <h2>On this page</h2>
            {list}
          </nav>
          <details>
            <summary>On this page</summary>
            {list}
          </details>
          <div className="legal-text">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id}>
                <h2>{i + 1}. {s.title}</h2>
                {s.body.map((b, j) => (typeof b === "string" ? <p key={j}>{b}</p> : <ul key={j}>{b.map((x) => <li key={x}>{x}</li>)}</ul>))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
