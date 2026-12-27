"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { askAgain, choose, mustAsk, notePage, watchChoice, watchVisit } from "@/lib/consent";

/** Asks once about cookies. Both answers are equally easy, and nothing is stored before "Accept". */
export default function CookieChoice() {
  const path = usePathname();
  const ask = useSyncExternalStore(watchChoice, mustAsk, () => false);
  useEffect(() => notePage(path), [path]);
  useEffect(watchVisit, []);
  if (!ask) return null;
  return (
    <section className="cookies" aria-label="Cookies">
      <p>
        <strong>Can we use cookies?</strong> They show us which pages you visit and for how long, if you come back, how you found us and your city. We use this to improve our website and to help you better.{" "}
        <Link href="/privacy#cookies">Read more</Link>
      </p>
      <div>
        <button className="btn" onClick={() => choose(false)}>Reject</button>
        <button className="btn" onClick={() => choose(true)}>Accept</button>
      </div>
    </section>
  );
}

/** In the footer, so people can change their answer. */
export const CookieSettings = () => <button type="button" onClick={askAgain}>Cookie settings</button>;
