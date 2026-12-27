"use client";

import { useState } from "react";

export type SceneName = "web" | "mobile" | "design" | "cloud" | "support" | "crm";

function DesignScene() {
  const [x, setX] = useState(50);
  const copy = (
    <>
      <strong>Fresh flowers by 9 am</strong>
      <em>Order tonight. We deliver across the city.</em>
      <u>Order flowers</u>
      <i />
    </>
  );
  return (
    <div className="wipe">
      <div className="wf">{copy}</div>
      <div className="fin" aria-hidden="true" style={{ "--x": `${100 - x}%` } as React.CSSProperties}>{copy}</div>
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(+e.target.value)} aria-label="Reveal the finished design" />
    </div>
  );
}

/** A small working picture of each service. */
export default function Scene({ name }: { name: SceneName }) {
  switch (name) {
    case "web":
      return (
        <div className="br" aria-hidden="true">
          <div className="bar"><i /><i /><i /></div>
          <div className="blk"><i /><i /><i /><i /></div>
        </div>
      );
    case "mobile":
      return (
        <div className="ph" aria-hidden="true">
          <b>Choose a time</b>
          <div className="sl">
            {["9:30", "10:00", "11:30", "12:00", "4:15", "5:00"].map((t) => <span key={t}>{t}</span>)}
          </div>
          <div className="bk">Book visit</div>
          <div className="ok">Booked for 11:30. See you then!</div>
          <div className="tap" />
        </div>
      );
    case "design":
      return <DesignScene />;
    case "cloud":
      return (
        <div className="pipe">
          <div><span>Your change is saved</span></div>
          <div><span>Checks run by themselves</span></div>
          <div><span>The new version is live</span></div>
        </div>
      );
    case "crm":
      return (
        <div className="leads" aria-hidden="true">
          <b>Today</b>
          {[["Kavya", "New enquiry"], ["Imran", "Follow up today"], ["Neha", "Site visit booked"]].map(([who, what]) => (
            <div key={who}><strong>{who}</strong><span>{what}</span></div>
          ))}
          <u>Send on WhatsApp</u>
          <em>Message ready</em>
        </div>
      );
    case "support":
      return (
        <div className="chat">
          <p>Hi, can you change our Sunday timings?</p>
          <p>Sure. What should they be?</p>
          <p>10 am to 2 pm</p>
          <p>Done. It’s live on your site now.</p>
        </div>
      );
  }
}
