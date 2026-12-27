/** Rupees for one US dollar. Checked in December 2026; update it if the rate moves a lot. */
export const RUPEES_PER_DOLLAR = 92;

/** Clients outside India pay this many times the Indian price. */
export const ABROAD_TIMES = 2;

export type Currency = "INR" | "USD";

/** Our prices are written in rupees everywhere. This changes each one in a text to the dollar price for clients abroad, for example "₹9,999 off" to "$217 off". */
export const inDollars = (text: string) =>
  text.replace(/₹(\d[\d,]*)/g, (_, n: string) => "$" + Math.round((Number(n.replace(/,/g, "")) * ABROAD_TIMES) / RUPEES_PER_DOLLAR).toLocaleString("en-US"));
