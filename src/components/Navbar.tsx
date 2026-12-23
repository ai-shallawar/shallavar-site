"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Butterfly from "./Butterfly";

const LINKS = [
  { name: "Services", href: "/services" },
  { name: "Work", href: "/#work" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // On the home page the paper story decides the header colour instead
  useEffect(() => {
    if (pathname === "/") return;
    const root = document.documentElement;
    const update = () => {
      if (scrollY > 30) root.dataset.nav = "off";
      else delete root.dataset.nav;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => {
      removeEventListener("scroll", update);
      delete root.dataset.nav;
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className={open ? "top open" : "top"}>
      <div className="w">
        <Link className="logo" href="/" onClick={() => setOpen(false)}>
          <Butterfly />
          Shallavar
        </Link>
        <nav id="nav" className={open ? "open" : undefined} aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined} onClick={() => setOpen(false)}>
              {l.name}
            </Link>
          ))}
        </nav>
        <Link className="btn" href="/contact">
          Get a free quote
        </Link>
        <button id="mb" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          <i />
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}
