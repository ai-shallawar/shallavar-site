import Money from "./Money";

export default function FAQ({ title = "Questions people ask us", items }: { title?: string; items: { q: string; a: string }[] }) {
  return (
    <section className="sec" id="faq">
      <div className="w">
        <h2>{title}</h2>
        <div className="faq">
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p><Money text={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
