"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type Lenis from "lenis";
import { calm, setLenis } from "@/lib/motion";

/** Smooth wheel scrolling, and paper that unfolds as it scrolls into view. Works the same in every browser. */
export default function SmoothMotion() {
  const pathname = usePathname();
  const scroller = useRef<Lenis | null>(null);

  useEffect(() => {
    if (calm()) return;
    let gone = false;
    let stop = () => {};
    Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (gone) return;
        gsap.registerPlugin(ScrollTrigger);
        // Touch keeps the phone's own scrolling
        const lenis = new Lenis({ lerp: 0.12, anchors: true, allowNestedScroll: true });
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        scroller.current = lenis;
        setLenis(lenis);
        stop = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
          scroller.current = null;
          setLenis(null);
        };
      })
      .catch(() => {});
    return () => {
      gone = true;
      stop();
    };
  }, []);

  useEffect(() => {
    // A glide from the last page must not carry on into this one
    scroller.current?.stop();
    scroller.current?.start();
    if (calm()) return;
    let gone = false;
    let undo = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (gone) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          const below = (el: Element) => el.getBoundingClientRect().top > innerHeight;
          const unfold = (el: Element, turn: "rotationX" | "rotationY", from: number, hinge: string, trigger: Element, start: string, end: string) => {
            gsap.set(el, { transformOrigin: hinge });
            gsap.fromTo(el, { [turn]: from }, { [turn]: 0, ease: "power1.out", scrollTrigger: { trigger, start, end, scrub: 0.5 } });
          };
          const wide = innerWidth > 900;

          // The services brochure opens panel by panel
          const brochure = document.querySelector(".fold");
          if (brochure && below(brochure))
            [...brochure.children].forEach((panel, i) =>
              wide
                ? unfold(panel, "rotationY", i % 2 ? -64 : 64, i % 2 ? "100% 50%" : "0% 50%", brochure, `top ${96 - i * 4}%`, `top ${50 - i * 4}%`)
                : unfold(panel, "rotationX", -48, "50% 0%", panel, "top 100%", "top 72%"),
            );

          // Price sheets drop open from their top edge
          document.querySelectorAll(".pk, .sheet").forEach((sheet) => {
            if (!below(sheet)) return;
            const place = wide ? [...sheet.parentElement!.children].indexOf(sheet) : 0;
            unfold(sheet, "rotationX", -58, "50% 0%", sheet, `top ${100 - place * 4}%`, `top ${70 - place * 4}%`);
          });
        });
        undo = () => context.revert();
      })
      .catch(() => {});
    return () => {
      gone = true;
      undo();
    };
  }, [pathname]);

  return null;
}
