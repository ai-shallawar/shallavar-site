"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SAMPLES: [id: string, label: string][] = [
  ["dental", "Dental clinic"],
  ["skin", "Skin and hair clinic"],
  ["physio", "Physiotherapy"],
  ["homeopathy", "Homeopathy"],
  ["child", "Child specialist"],
  ["ayurveda", "Ayurveda"],
  ["pet", "Pet clinic"],
  ["gynae", "Women’s clinic"],
  ["clinic", "Family clinic"],
  ["law", "Law firm"],
  ["realestate", "Real estate"],
];
const sample = (id: string, size: string) => `https://${id}-${size}.shallavar.com`;

const SITES = [
  {
    id: "eco",
    label: "Eco Plants Group",
    text: "A landscaping and plant supply website we built, with online booking and enquiries.",
    links: [["Open the website", "https://eco-plants-group.vercel.app"]],
  },
  ...SAMPLES.map(([id, label]) => ({
    id,
    label,
    text: "A sample we made. Yours gets your own name, photos, colours and services.",
    links: [
      ["Premium site", sample(id, "pro")],
      ["Full site", sample(id, "medium")],
      ["One page", sample(id, "basic")],
    ],
  })),
];

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Pick a business and the sheet turns over to a website made for it. */
export default function Work() {
  const [now, setNow] = useState(0);
  const [warm, setWarm] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const turn = useRef(0);

  // The sheet lifts open as it scrolls into view
  useEffect(() => {
    if (calm()) return;
    const el = stage.current!;
    const sheet = page.current!;
    const unfold = () => {
      const k = Math.max(0, Math.min(1, (innerHeight - el.getBoundingClientRect().top) / (innerHeight * 0.62)));
      const angle = (1 - k) ** 2 * 50;
      sheet.style.transform = angle < 0.1 ? "none" : `rotateX(${-angle}deg)`;
    };
    unfold();
    addEventListener("scroll", unfold, { passive: true });
    addEventListener("resize", unfold);
    return () => {
      removeEventListener("scroll", unfold);
      removeEventListener("resize", unfold);
    };
  }, []);

  const pick = async (i: number, button: HTMLElement) => {
    const row = button.parentElement!;
    row.scrollTo({ left: button.offsetLeft - row.offsetLeft - 24, behavior: calm() ? "auto" : "smooth" });
    if (i === now) return;
    setWarm(true);
    if (calm()) return setNow(i);
    const mine = ++turn.current;
    const sheet = page.current!.firstElementChild!;
    const side = i > now ? -1 : 1;
    await sheet.animate([{ transform: "none" }, { transform: `rotateY(${side * 88}deg)` }], { duration: 190, easing: "ease-in", fill: "forwards" }).finished.catch(() => {});
    if (mine !== turn.current) return;
    setNow(i);
    sheet.getAnimations().forEach((a) => a.cancel());
    sheet.animate([{ transform: `rotateY(${-side * 88}deg)` }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.2,.8,.3,1)" });
  };

  const site = SITES[now];
  return (
    <div className="wk" onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)}>
      <div className="wkl" role="group" aria-label="Choose a website to see">
        {SITES.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === now} onClick={(e) => pick(i, e.currentTarget)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="wks" ref={stage}>
        <div className="wkp" ref={page}>
          <a className="pic" href={site.links[0][1]} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${site.label} website`}>
            {SITES.map((s, i) =>
              i === now || warm ? (
                <Image key={s.id} src={`/work/${s.id}.jpg`} alt="" width={1280} height={800} sizes="(max-width: 900px) 100vw, 860px" data-on={i === now} />
              ) : null,
            )}
          </a>
        </div>
        <div className="wkt" aria-live="polite">
          <h3>{site.label}</h3>
          <p>{site.text}</p>
          <div>
            {site.links.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
