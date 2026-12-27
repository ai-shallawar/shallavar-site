"use client";

import { useSyncExternalStore } from "react";
import { chooseMotion, motionChoice } from "@/lib/motion";

const never = () => () => {};

/** Lets visitors whose device turns animations off play them here anyway. */
export default function MotionSwitch({ className, onlyWhenOff }: { className?: string; onlyWhenOff?: boolean }) {
  const choice = useSyncExternalStore(never, motionChoice, () => "none" as const);
  if (choice === "none" || (onlyWhenOff && choice === "on")) return null;
  return (
    <button type="button" className={className} onClick={() => chooseMotion(choice === "off")}>
      {choice === "off" ? "Play animations" : "Stop animations"}
    </button>
  );
}
