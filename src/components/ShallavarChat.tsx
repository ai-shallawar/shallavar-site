"use client";

import Chatbot from "@/chatbot/Chatbot";
import { shallavarBot } from "@/chatbot/shallavar";
import type { BotLead, LeadResult } from "@/chatbot/types";
import { OFFER_PERCENT } from "@/lib/holiday-offer";
import { visitSummary, visitTrail } from "@/lib/consent";
import { useBusinessName } from "@/lib/enquiry-store";
import { PHONE } from "@/lib/site";
import Butterfly from "./Butterfly";
import { useHolidayOffer } from "./HolidayOffer";
import { useMoney } from "./Money";

/** The chatbot with Shallavar's answers. Enquiries go the same way as the contact form. */
export default function ShallavarChat() {
  const company = useBusinessName();
  const offer = useHolidayOffer();
  const offerText = offer && `Holiday offer: ${OFFER_PERCENT}% off Full Fold and Flight until ${offer.lastDay}.`;

  const money = useMoney();
  const bot = shallavarBot(offerText);
  const steps = Object.fromEntries(Object.entries(bot.steps).map(([key, step]) => [key, { ...step, say: step.say.map(money) }]));

  const smart = async (question: string) => {
    const found = await bot.smart?.(question, "");
    return found ? { ...found, say: found.say.map(money) } : null;
  };

  const send = async (lead: BotLead): Promise<LeadResult> => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company, ...lead, visits: visitSummary(), trail: visitTrail() }),
    });
    const body = await res.json().catch(() => ({}));
    return res.ok
      ? { ok: true, text: body.message ?? "Thank you. We’ll call you back soon." }
      : { ok: false, text: body.error ?? `That didn’t send. Please call us on ${PHONE}.` };
  };

  return <Chatbot config={{ ...bot, steps, smart }} icon={<Butterfly />} arrival={<span className="cb-arrive cb-paper" aria-hidden="true"><i /><i /></span>} onLead={send} />;
}
