"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SERVICES } from "@/lib/site";
import Scene, { type SceneName } from "./Scene";

const PANELS: { tone: string; scene: SceneName; text: string }[] = [
  { tone: "t-sky", scene: "web", text: "Fast websites that look right on every screen and are easy to find on Google. Online stores and custom web apps too." },
  { tone: "t-blue", scene: "mobile", text: "Apps for iPhone and Android, built with React Native and Flutter, from the first screen to the app stores." },
  { tone: "t-pink", scene: "design", text: "We plan each screen around what your customer came to do. Drag the slider to turn a sketch into a finished design." },
  { tone: "t-navy", scene: "cloud", text: "Every change is tested and published automatically, on hosting that suits your size and budget." },
  { tone: "t-sky", scene: "support", text: "Updates, security fixes and small changes after launch. Message us and a person replies." },
  { tone: "t-blue", scene: "crm", text: "Our own app for small teams. It keeps every enquiry in one list, writes the WhatsApp message and reminds you to follow up." },
];

/** The services as a folded brochure: one panel open at a time. */
export default function ServiceFold() {
  const [active, setActive] = useState(0);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  return (
    <div className="fold">
      {SERVICES.map((s, i) => {
        const p = PANELS[i];
        const on = i === active;
        return (
          <div key={s.href} className={`pn ${p.tone}${on ? " on" : ""}`}>
            <button
              aria-label={`Open ${s.name}`}
              onClick={() => {
                setActive(i);
                requestAnimationFrame(() => links.current[i]?.focus({ preventScroll: true }));
              }}
            >
              <span>{s.name}</span>
            </button>
            <div className="in">
              <div>
                <h3>{s.name}</h3>
                <p className="d">{p.text}</p>
                <Link href={s.href} ref={(el) => { links.current[i] = el; }}>
                  See {s.name.startsWith("Shallavar") ? s.name : s.name.toLowerCase().replace("ui/ux", "UI/UX")}
                </Link>
              </div>
              <div className="sc">{on && <Scene name={p.scene} />}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
