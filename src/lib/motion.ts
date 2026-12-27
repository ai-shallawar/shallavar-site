import type Lenis from "lenis";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const chosen = () => {
  try {
    return localStorage.getItem("motion") === "on";
  } catch {
    return false;
  }
};

/** True when animations should stay off: the device asks for less motion and the visitor hasn't turned them on here. */
export const calm = () => reduced() && !chosen();

/** Only visitors whose device asks for less motion get the switch. */
export const motionChoice = (): "none" | "on" | "off" => (!reduced() ? "none" : chosen() ? "on" : "off");

export const chooseMotion = (on: boolean) => {
  try {
    if (on) localStorage.setItem("motion", "on");
    else localStorage.removeItem("motion");
  } catch {}
  location.reload();
};

/** Runs before the page paints, so the styles know the visitor's choice. */
export const MOTION_SCRIPT = `try{if(localStorage.getItem("motion")==="on")document.documentElement.dataset.motion="on"}catch(e){}`;

let lenis: Lenis | null = null;
export const setLenis = (value: Lenis | null) => {
  lenis = value;
};

/** Smooth scroll to a height on the page. */
export const glideTo = (top: number) => {
  if (lenis) lenis.scrollTo(top, { duration: 1.4 });
  else scrollTo({ top, behavior: calm() ? "auto" : "smooth" });
};
