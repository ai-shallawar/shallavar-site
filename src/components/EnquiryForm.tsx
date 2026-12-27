"use client";

import { useRef, useState } from "react";
import { setChosenPack, useBusinessName, useChosenPack } from "@/lib/enquiry-store";
import { CRM_NEED } from "@/lib/crm";
import { visitSummary, visitTrail } from "@/lib/consent";
import { POLICIES } from "@/lib/legal/shared";
import { PHONE } from "@/lib/site";
import Agree from "./Agree";
import { useCurrency } from "./Money";
import { calm } from "@/lib/motion";

const NEEDS = ["A website", "A mobile app", "UI/UX design", "A website chatbot", CRM_NEED, "Cloud and deployment", "SEO", "Support for an existing site", "Something else"];
const BUDGETS = {
  INR: ["Under ₹20,000", "₹20,000 to ₹40,000", "₹40,000 to ₹80,000", "₹80,000 to ₹2,00,000", "Over ₹2,00,000"],
  USD: ["Under $500", "$500 to $1,000", "$1,000 to $2,000", "$2,000 to $5,000", "Over $5,000"],
};

/** A small swarm of butterflies when an enquiry is sent. */
const celebrate = (el: HTMLElement) => {
  if (calm()) return;
  const b = el.getBoundingClientRect();
  for (let i = 0; i < 16; i++) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.innerHTML = '<use href="#bf"/>';
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = `position:fixed;z-index:30;pointer-events:none;width:44px;height:44px;left:${b.left + (b.width * (i + 0.5)) / 16 - 22}px;top:${b.top - 10}px`;
    document.body.append(svg);
    const drift = (i - 7.5) * 46;
    const rise = 260 + Math.random() * 320;
    svg.animate(
      [
        { transform: "scale(0)", opacity: 1 },
        { transform: `translate(${drift * 0.4}px,${-rise * 0.4}px) scale(1) rotate(-14deg)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${drift * 0.9}px,${-rise * 0.75}px) scale(.5,1) rotate(12deg)`, opacity: 1, offset: 0.7 },
        { transform: `translate(${drift * 1.3}px,${-rise * 1.2}px) scale(.8) rotate(-10deg)`, opacity: 0 },
      ],
      { duration: 1900 + Math.random() * 900, easing: "cubic-bezier(.2,.6,.3,1)", fill: "forwards" },
    ).onfinish = () => svg.remove();
  }
};

type Props = {
  /** Adds the project questions used on the contact page. */
  full?: boolean;
  /** For a page about one thing: what they want, so the form does not ask. */
  need?: string;
  button?: string;
};

export default function EnquiryForm({ full = false, need, button: action = "Request a call" }: Props) {
  const business = useBusinessName();
  const chosen = useChosenPack();
  const pack = need ? "" : chosen;
  const currency = useCurrency();
  const button = useRef<HTMLButtonElement>(null);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setSending(true);
    setResult(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company: business, ...data, ...(pack && { service: `${pack} package` }), ...(need && { service: need }), visits: visitSummary(), trail: visitTrail() }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset();
        if (!need) setChosenPack("");
        if (button.current) celebrate(button.current);
        setResult({ ok: true, text: body.message ?? "Thank you. We’ll call you back soon." });
      } else setResult({ ok: false, text: body.error ?? `That didn’t send. Please call us on ${PHONE}.` });
    } catch {
      setResult({ ok: false, text: `You seem to be offline. Try again, or call us on ${PHONE}.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Your name
        <input name="name" autoComplete="name" maxLength={120} required />
      </label>
      <label>
        Phone number
        <input name="phone" type="tel" autoComplete="tel" maxLength={30} pattern="[0-9+\(\) .\-]{7,30}" title="Use digits only, for example 94821 37212" required />
      </label>
      {full && (
        <>
          <label>
            Email (optional)
            <input name="email" type="email" autoComplete="email" maxLength={200} />
          </label>
          <label>
            Business name (optional)
            <input name="company" autoComplete="organization" maxLength={160} />
          </label>
        </>
      )}
      {need && (
        <label>
          Business name (optional)
          <input name="company" autoComplete="organization" maxLength={160} defaultValue={business} />
        </label>
      )}
      <div className={full ? "two" : undefined} hidden={!!need}>
        {need ? null : pack ? (
          <p className="picked">
            Your package: <strong>{pack}</strong>
            <button type="button" onClick={() => setChosenPack("")}>Change</button>
          </p>
        ) : (
          <label>
            What do you need?
            <select name="service">{NEEDS.map((n) => <option key={n}>{n}</option>)}</select>
          </label>
        )}
        {full && (
          <label>
            Budget
            <select name="budget" defaultValue="">
              <option value="">Not sure yet</option>
              {BUDGETS[currency].map((b) => <option key={b}>{b}</option>)}
            </select>
          </label>
        )}
      </div>
      {full && (
        <label>
          Tell us about it (optional)
          <textarea name="message" maxLength={5000} />
        </label>
      )}
      <label className="trap" aria-hidden="true">
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <Agree links={POLICIES} className="agree" />
      <button className="btn" ref={button} disabled={sending}>
        {sending ? "Sending" : action}
      </button>
      <div className={result && !result.ok ? "msg bad" : "msg"} role="status">{result?.text}</div>
    </form>
  );
}
