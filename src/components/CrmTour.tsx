"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CRM_STEPS } from "@/lib/crm";
import { calm } from "@/lib/motion";

/** A lead's way through the CRM. Pick a step to see the real screen for it. */
export default function CrmTour() {
  const [now, setNow] = useState(1);
  // The other screens load once someone shows interest
  const [warm, setWarm] = useState(false);
  const pic = useRef<HTMLDivElement>(null);
  const pick = (i: number) => {
    setWarm(true);
    setNow(i);
    // On phones the screen is below the list, so bring it into view
    if (matchMedia("(max-width: 900px)").matches) pic.current?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "center" });
  };
  return (
    <div className="ct" onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)}>
      <ol>
        {CRM_STEPS.map((s, i) => (
          <li key={s.id}>
            <button type="button" aria-pressed={i === now} onClick={() => pick(i)}>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </button>
          </li>
        ))}
      </ol>
      <div>
        <div className="ct-pic" ref={pic}>
          {CRM_STEPS.map((s, i) =>
            i === now || warm ? (
              <div key={s.id} data-on={i === now} aria-hidden={i !== now}>
                <Image className="ct-wide" src={`/crm/${s.id}.jpg`} alt={s.alt} width={1600} height={1000} sizes="(max-width: 900px) 100vw, 800px" />
                <Image className="ct-phone" src={`/crm/${s.id}-phone.jpg`} alt={s.alt} width={780} height={1600} sizes="320px" />
              </div>
            ) : null,
          )}
        </div>
        <p className="ct-note">Real screens from Shallavar CRM. The names and numbers are made up.</p>
      </div>
    </div>
  );
}
