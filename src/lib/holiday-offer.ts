/**
 * The Holiday offer turns itself on and off each year, so nothing needs editing.
 * Keep real gaps between the seasons: the regular price is only true if people pay it at other times.
 */
export const OFFER_PERCENT = 10;

/** First and last day of each offer, as [month, day]. Days run on India time. Keep each to 9 days or less, so the timer stays under 10 days. */
const SEASONS: { from: [number, number]; to: [number, number] }[] = [
  { from: [12, 24], to: [1, 1] }, // Christmas and year end
  { from: [1, 10], to: [1, 16] }, // Sankranti
  { from: [1, 23], to: [1, 29] }, // Republic Day
  { from: [4, 2], to: [4, 10] }, // Spring holidays, often near Ugadi
  { from: [5, 1], to: [5, 9] }, // Summer holidays
  { from: [8, 10], to: [8, 18] }, // Independence Day
  { from: [10, 2], to: [10, 10] }, // Gandhi Jayanti, often near Dasara
  { from: [10, 28], to: [11, 5] }, // Rajyotsava, often near Deepavali
];

const INDIA = 5.5 * 3_600_000;
const midnight = (year: number, month: number, day: number) => Date.UTC(year, month - 1, day) - INDIA;

/** When the running offer ends, or null when no offer is on. */
export function offerEnd(now: number): number | null {
  const thisYear = new Date(now + INDIA).getUTCFullYear();
  for (const { from, to } of SEASONS)
    for (const year of [thisYear - 1, thisYear]) {
      const end = midnight(to[0] < from[0] ? year + 1 : year, to[0], to[1] + 1);
      if (now >= midnight(year, ...from) && now < end) return end;
    }
  return null;
}

/** The last day of the offer, for example "26 January". */
export const lastDay = (end: number) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" }).format(end - 1);

/** The time left, split for a countdown. */
export function countdown(ms: number): [value: number, unit: string][] {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return [
    [Math.floor(seconds / 86_400), "days"],
    [Math.floor(seconds / 3600) % 24, "hours"],
    [Math.floor(seconds / 60) % 60, "min"],
    [seconds % 60, "sec"],
  ];
}
