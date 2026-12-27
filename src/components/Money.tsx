"use client";

import { useSyncExternalStore } from "react";
import { inDollars, type Currency } from "@/lib/currency";

let found: Currency | undefined;

/** Rupees when the visitor's device is on India time, dollars anywhere else. Add ?currency=usd or ?currency=inr to an address to preview either. */
const detect = (): Currency => {
  if (found) return found;
  const asked = new URLSearchParams(location.search).get("currency")?.toUpperCase();
  if (asked === "INR" || asked === "USD") return (found = asked);
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return (found = zone === "Asia/Kolkata" || zone === "Asia/Calcutta" ? "INR" : "USD");
};
const never = () => () => {};

export const useCurrency = () => useSyncExternalStore<Currency>(never, detect, () => "INR");

/** Returns a function that shows the rupee prices in a text in the visitor's currency. */
export function useMoney() {
  const currency = useCurrency();
  return (text: string) => (currency === "USD" ? inDollars(text) : text);
}

/** For pages that run on the server. */
export default function Money({ text }: { text: string }) {
  return useMoney()(text);
}
