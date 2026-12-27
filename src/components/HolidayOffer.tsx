"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { countdown, lastDay, OFFER_PERCENT, offerEnd } from "@/lib/holiday-offer";

const Now = createContext(0);

/** Keeps one clock for the page. It starts from the server's time, so the first view matches the page that was sent. */
export function OfferClock({ start, children }: { start: number; children: ReactNode }) {
  const [now, setNow] = useState(start);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick);
    const every = setInterval(tick, 5000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearTimeout(first);
      clearInterval(every);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  return <Now value={now}>{children}</Now>;
}

/** The running offer, or null. */
export function useHolidayOffer() {
  const now = useContext(Now);
  const end = offerEnd(now);
  return end === null ? null : { end, lastDay: lastDay(end) };
}

/** Ticks every second to the real end of the offer. */
function Countdown({ end }: { end: number }) {
  const [now, setNow] = useState(useContext(Now));
  useEffect(() => {
    const every = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(every);
  }, []);
  return (
    <div className="count" role="timer" aria-label="Time left on the offer">
      {countdown(end - now).map(([value, unit]) => (
        <span key={unit}>
          <b>{String(value).padStart(2, "0")}</b> {unit}
        </span>
      ))}
    </div>
  );
}

export function OfferBanner() {
  const offer = useHolidayOffer();
  if (!offer) return null;
  return (
    <div className="offer">
      <p>
        <strong>Holiday offer: {OFFER_PERCENT}% off Full Fold and Flight</strong>
        Ends {offer.lastDay}
      </p>
      <Countdown end={offer.end} />
    </div>
  );
}
