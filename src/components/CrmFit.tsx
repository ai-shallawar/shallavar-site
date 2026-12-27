"use client";

import { useState } from "react";
import { CRM_FITS } from "@/lib/crm";

/** Shows how the CRM's messages and words change with the kind of business. */
export default function CrmFit() {
  const [id, setId] = useState(CRM_FITS[0].id);
  const f = CRM_FITS.find((x) => x.id === id)!;
  return (
    <div className="cf">
      <div>
        <div className="chips" role="group" aria-label="Choose your kind of business">
          {CRM_FITS.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.label}</button>
          ))}
        </div>
        <dl aria-live="polite">
          <div><dt>The next step is called</dt><dd>{f.next[0].toUpperCase() + f.next.slice(1)}</dd></div>
          <div><dt>Your customers are sorted into</dt><dd>{f.types.join(", ")}</dd></div>
        </dl>
        <p>You can change every word and message in Settings.</p>
      </div>
      <div className="chat" key={id}>
        <p><span className="sr">{f.customer} asks: </span>{f.asks}</p>
        <p><span className="sr">{f.business} replies: </span>Hi {f.customer}, this is {f.business}. Thank you for your enquiry about {f.about}. When is a good time to call you?</p>
        <p><span className="sr">{f.customer}: </span>Any time after 5.</p>
        <p><span className="sr">{f.business}: </span>Hi {f.customer}, thank you for your interest in {f.business}. The next step is {/^[aeiou]/.test(f.next) ? "an" : "a"} {f.next}. Which day and time suit you?</p>
      </div>
    </div>
  );
}
