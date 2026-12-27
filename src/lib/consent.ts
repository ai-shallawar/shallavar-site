/**
 * The visitor's cookie choice, and what we remember only when they accept.
 * Nothing here is stored before "Accept". "Reject", now or later, removes it all.
 */
const DAYS = 180;
/** Read by HQ's visitor counter (t.js) too, so keep the name in step with it. */
const VISITOR = "hq_visitor";
const CHOICE = "cookie-choice";
const JOURNEY = "journey";
/** A gap this long starts a new visit. */
const NEW_VISIT = 30 * 60_000;

export type Choice = "yes" | "no" | "";
type Journey = { first: number; last: number; visits: number; from: string; pages: string[] };

const read = (name: string) => document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1] ?? "";
const write = (name: string, value: string, days = DAYS) => {
  document.cookie = `${name}=${value}; path=/; max-age=${days * 86_400}; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
};

const listeners = new Set<() => void>();
let reopened = false;
const changed = () => listeners.forEach((l) => l());
export const watchChoice = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const choice = (): Choice => (["yes", "no"].includes(read(CHOICE)) ? (read(CHOICE) as Choice) : "");
export const mustAsk = () => reopened || !choice();
/** Opens the question again, from the link in the footer. */
export const askAgain = () => {
  reopened = true;
  changed();
};

export const choose = (yes: boolean) => {
  reopened = false;
  write(CHOICE, yes ? "yes" : "no");
  if (yes) {
    if (!read(VISITOR)) write(VISITOR, crypto.randomUUID().replaceAll("-", ""));
    notePage(location.pathname);
    dispatchEvent(new Event("hq-visitor"));
  } else {
    write(VISITOR, "", 0);
    try {
      localStorage.removeItem(JOURNEY);
    } catch {}
  }
  changed();
};

const journey = (): Journey | null => {
  try {
    const j = JSON.parse(localStorage.getItem(JOURNEY) ?? "null");
    return j && Date.now() - j.last < DAYS * 86_400_000 ? j : null;
  } catch {
    return null;
  }
};

const cameFrom = () => {
  const campaign = new URLSearchParams(location.search).get("utm_source");
  if (campaign) return campaign.slice(0, 60);
  try {
    const host = new URL(document.referrer).hostname.replace(/^www\./, "");
    return host === location.hostname.replace(/^www\./, "") ? "" : host;
  } catch {
    return "";
  }
};

/** Remembers a page in this browser, for people who accepted. It is sent only with their own enquiry. */
export function notePage(path: string) {
  if (choice() !== "yes") return;
  const now = Date.now();
  const old = journey();
  const j = old ?? { first: now, last: 0, visits: 0, from: cameFrom(), pages: [] };
  if (now - j.last > NEW_VISIT) j.visits++;
  j.last = now;
  if (j.pages.at(-1) !== path) j.pages = [...j.pages, path].slice(-15);
  try {
    localStorage.setItem(JOURNEY, JSON.stringify(j));
  } catch {}
}

/** Their visits in words, to go with an enquiry. Empty unless they accepted. */
export function visitSummary() {
  const j = choice() === "yes" ? journey() : null;
  if (!j) return "";
  const since = new Date(j.first).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return [
    `Visits: ${j.visits}, first on ${since}`,
    `Came from: ${j.from || "typed the address or unknown"}`,
    `Pages: ${j.pages.map((p) => (p === "/" ? "Home" : p)).join(", ")}`,
    `Visitor code in HQ: ${read(VISITOR).slice(0, 6)}`,
  ].join("\n");
}
