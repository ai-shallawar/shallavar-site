"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { findStep } from "./match";
import type { BotConfig, BotLead, BotStep, LeadResult } from "./types";
import "./chatbot.css";

type Message = { from: "bot" | "me"; say: string[]; links?: BotStep["links"]; details?: boolean };

const outside = (href: string) => /^https?:/.test(href);

/** A guided chat: tap an option or type a question. Business text comes from `config`, and `onLead` delivers the enquiry. */
export default function Chatbot({ config, icon, onLead }: { config: BotConfig; icon: ReactNode; onLead: (lead: BotLead) => Promise<LeadResult> }) {
  const first = config.steps[config.start];
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", say: first.say, links: first.links }]);
  const [stepKey, setStepKey] = useState(config.start);
  const [typedPhone, setTypedPhone] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const step = config.steps[stepKey];

  // Bring the visitor's latest question to the top, so a long answer is read from its start
  useEffect(() => {
    const box = log.current;
    const mine = box?.querySelectorAll<HTMLElement>(".cb-me");
    const latest = mine?.[mine.length - 1];
    if (box && latest) box.scrollTop = latest.offsetTop - 12;
  }, [messages]);

  const open = () => {
    panel.current?.showPopover();
    panel.current?.focus();
  };
  const close = () => {
    panel.current?.hidePopover();
    opener.current?.focus();
  };

  const go = (key: string, said: string) => {
    const next = config.steps[key];
    setMessages((m) => [...m, { from: "me", say: [said] }, { from: "bot", say: next.say, links: next.links }]);
    setStepKey(key);
    setError("");
  };

  const ask = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const question = String(new FormData(form).get("question")).trim();
    if (!question) return;
    const key = findStep(config, question);
    setTypedPhone(key === config.callback ? (question.match(/\+?\d[\d\s().-]{8,}\d/)?.[0] ?? "") : "");
    go(key, question);
    form.reset();
  };

  const asked = messages.filter((m) => m.from === "me" && !m.details).map((m) => m.say[0]);

  const sendLead = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (k: string) => String(data.get(k) ?? "").trim();
    setSending(true);
    setError("");
    const result = await onLead({
      name: field("name"),
      phone: field("phone"),
      website: field("website"),
      service: step.lead ?? "",
      message: `From the website chat. They chose or asked: ${asked.join(" > ")}`.slice(0, 2000),
    }).catch(() => ({ ok: false, text: `That didn’t send. Please call us on ${config.phone}.` }));
    setSending(false);
    if (!result.ok) return setError(result.text);
    setMessages((m) => [...m, { from: "me", say: [`${field("name")}, ${field("phone")}`], details: true }, { from: "bot", say: [result.text] }]);
    setStepKey(config.start);
    panel.current?.focus();
  };

  const last = asked[asked.length - 1];
  const whatsapp = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Hi ${config.name}, I was on your website chat${last ? ` asking about: ${last}` : ""}.`.slice(0, 500))}`;
  const colors = { "--cb-main": config.colors?.main, "--cb-dark": config.colors?.dark, "--cb-soft": config.colors?.soft } as CSSProperties;

  return (
    <>
      <button ref={opener} type="button" className="cb-open" style={colors} onClick={open} aria-haspopup="dialog">
        {icon}
        <span>{config.openLabel}</span>
      </button>
      <div
        ref={panel}
        popover="manual"
        role="dialog"
        aria-label={`Chat with ${config.name}`}
        tabIndex={-1}
        className="cb"
        style={colors}
        onKeyDown={(e) => e.key === "Escape" && close()}
      >
        <div className="cb-top">
          {icon}
          <div>
            <strong>{config.name}</strong>
            <span>{config.tagline}</span>
          </div>
          <button type="button" onClick={close} aria-label="Close chat">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="cb-log" ref={log}>
          <div role="log" className="cb-msgs">
            {messages.map((m, i) => (
              <div key={i} className={m.from === "me" ? "cb-me" : "cb-bot"}>
                {m.say.map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
                {m.links && (
                  <ul>
                    {m.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} {...(outside(l.href) && { target: "_blank", rel: "noopener noreferrer" })}>
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {step.lead && (
            <form className="cb-lead" key={messages.length} onSubmit={sendLead}>
              <label>
                Your name
                <input name="name" autoComplete="name" maxLength={120} required />
              </label>
              <label>
                Phone number
                <input name="phone" type="tel" autoComplete="tel" maxLength={30} pattern="[0-9+\(\) .\-]{7,30}" title="Use digits only, for example 98765 43210" defaultValue={typedPhone} required />
              </label>
              <label className="cb-trap" aria-hidden="true">
                Leave this empty
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <button disabled={sending}>{sending ? "Sending" : "Call me back"}</button>
              <p className="cb-error" role="alert">{error}</p>
              <p>{config.consent}</p>
            </form>
          )}

          {step.options && (
            <div className="cb-options">
              {step.options.map((o) => (
                <button key={o.label} type="button" onClick={() => {
                  go(o.step, o.label);
                  // The tapped button goes away, so keep keyboard focus in the chat
                  panel.current?.focus();
                }}>
                  {o.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="cb-end">
          <form onSubmit={ask}>
            <input name="question" aria-label="Type your question" placeholder="Type your question" maxLength={300} autoComplete="off" enterKeyHint="send" />
            <button>Ask</button>
          </form>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            Talk to a person on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
