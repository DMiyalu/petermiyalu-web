"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { locales, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionnaires";

const sections = ["accueil", "oeuvres", "expositions", "apropos", "actualites", "contact"] as const;

/** Écart minimal de défilement (px) avant de masquer ou réafficher le header. */
const SEUIL = 6;

export default function Header({ lang }: { lang: Locale }) {
  const { nav } = getDict(lang);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [cache, setCache] = useState(false);
  const [enHaut, setEnHaut] = useState(true);
  const dernierY = useRef(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - dernierY.current;
        setEnHaut(y < 80);
        if (y < 80) setCache(false);
        else if (delta > SEUIL) setCache(true); // on descend : on masque
        else if (delta < -SEUIL) setCache(false); // on remonte : on réaffiche
        if (Math.abs(delta) > SEUIL) dernierY.current = y;
      });
    };
    dernierY.current = window.scrollY;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Le menu mobile ouvert garde le header visible.
  const masque = cache && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 flex h-[65px] items-center gap-[30px] px-[5%] transition-[transform,background-color] duration-300 md:h-[78px] ${
        masque ? "-translate-y-full" : "translate-y-0"
      } ${
        enHaut
          ? "bg-[#080909aa] md:bg-transparent md:bg-[linear-gradient(#0007,transparent)]"
          : "bg-[#080909e6] backdrop-blur-sm"
      }`}
    >
      <a href="#accueil" className="text-xs tracking-[1px]">
        PETER MIYALU
      </a>
      <button
        type="button"
        className="ml-auto border-0 bg-transparent text-2xl text-white md:hidden"
        aria-label={open ? nav.fermerMenu : nav.ouvrirMenu}
        aria-expanded={open}
        aria-controls="menu-principal"
        onClick={() => setOpen((v) => !v)}
      >
        ☰
      </button>
      <nav
        id="menu-principal"
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[65px] flex-col gap-[28px] bg-[#111] p-[25px] text-xs md:static md:ml-auto md:flex md:flex-row md:bg-transparent md:p-0`}
      >
        {sections.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className="border-b border-transparent hover:border-current"
            onClick={() => setOpen(false)}
          >
            {nav[id]}
          </a>
        ))}
      </nav>
      <nav aria-label={nav.langue} className="flex gap-1.5 text-[11px] md:ml-[30px]">
        {locales.map((l, i) => (
          <span key={l} className="flex gap-1.5">
            {i > 0 && <span aria-hidden="true">|</span>}
            <a
              href={`/${l}`}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? "true" : undefined}
              // Garde la section courante (#oeuvres…) en changeant de langue.
              onClick={(e) => {
                e.preventDefault();
                router.push(`/${l}${window.location.hash}`);
              }}
              className={`border-b uppercase ${l === lang ? "border-current" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              {l}
            </a>
          </span>
        ))}
      </nav>
    </header>
  );
}
