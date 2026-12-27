"use client";

import { useEffect, useRef } from "react";
import { setBusinessName } from "@/lib/enquiry-store";
import { startPaperStory, type PaperStory as Story } from "@/lib/paper-story";
import { WHATSAPP } from "@/lib/site";
import MotionSwitch from "./MotionSwitch";

const STEPS = [
  { name: "Idea", at: 0 },
  { name: "Website", at: 0.3 },
  { name: "App", at: 0.585 },
  { name: "Launch", at: 0.9 },
];

export default function PaperStory() {
  const home = useRef<HTMLElement>(null);
  const story = useRef<Story | null>(null);

  useEffect(() => {
    const s = startPaperStory(home.current!);
    story.current = s;
    return () => {
      setBusinessName("");
      s.destroy();
    };
  }, []);

  return (
    <section id="home" ref={home}>
      <div className="stage">
        <div className="word w1" aria-hidden="true">Website</div>
        <div className="word w2" aria-hidden="true">App</div>
        <div className="word w3" aria-hidden="true">Launch</div>
        <canvas id="gl3" role="img" aria-label="A crumpled sheet of paper opens into a sketch, becomes a website, folds into a phone app, then folds into a butterfly" />
        <div className="intro">
          <h1>
            <span>Bring an idea. </span>
            <span>Launch a </span>
            <span>website or app.</span>
          </h1>
          <p>Shallavar designs and builds websites and mobile apps for businesses in Bangalore, then stays on to look after them.</p>
          <label className="nm" htmlFor="bn">
            Write your business name on the paper
            <input
              id="bn"
              maxLength={26}
              placeholder="Blue Lotus Cafe"
              autoComplete="organization"
              onChange={(e) => {
                setBusinessName(e.target.value.trim());
                story.current?.setName(e.target.value);
              }}
            />
          </label>
          <div className="row">
            <a className="btn" href="#contact">Get a free quote</a>
            <a className="btn alt" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
          <MotionSwitch className="play" onlyWhenOff />
        </div>
        <p className="say">Your sketch becomes a fast website that customers can find on Google.</p>
        <p className="say">The same idea folds down to fit your customer’s hand.</p>
        <p className="say">Then we set it free, and stay close to look after it.</p>
        <p className="hint">Scroll or drag to fold the paper</p>
        <div className="rail">
          {STEPS.map((s) => (
            <button key={s.name} onClick={() => story.current?.goTo(s.at)}>
              {s.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
