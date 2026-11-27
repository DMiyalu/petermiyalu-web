"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { carrousel } from "@/data/images";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionnaires";

/** Durée d’affichage de chaque image (ms). */
const DUREE = 6000;

export default function Hero({ lang }: { lang: Locale }) {
  const { hero } = getDict(lang);
  const [index, setIndex] = useState(0);
  const [pause, setPause] = useState(false);
  const count = carrousel.length;

  useEffect(() => {
    if (pause || count < 2) return;
    // Pas de défilement automatique si l’utilisateur limite les animations.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), DUREE);
    return () => window.clearTimeout(timer);
  }, [index, pause, count]);

  return (
    <section
      id="accueil"
      aria-roledescription="carousel"
      aria-label={hero.diaporama}
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
      onFocus={() => setPause(true)}
      onBlur={() => setPause(false)}
      className="relative h-screen max-h-[1050px] min-h-[660px] overflow-hidden bg-black md:min-h-[650px]"
    >
      {carrousel.map((img, i) => {
        const vertical = img.height > img.width;
        return (
          <div
            key={img.src}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out motion-reduce:transition-none ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Portraits sur fond sombre : en entier, calés à droite sur ordinateur (bord gauche
                fondu dans le noir) ; recadrés plein écran sur mobile. Paysages : plein écran. */}
            <div
              className={vertical ? "absolute inset-0 md:left-auto md:aspect-(--ratio) md:h-full" : "absolute inset-0"}
              style={{ "--ratio": `${img.width} / ${img.height}` } as CSSProperties}
            >
              <Image
                src={img.src}
                alt={hero.alts[i] ?? ""}
                fill
                preload={i === 0}
                sizes={vertical ? "(min-width: 701px) 60vw, 100vw" : "100vw"}
                className={vertical ? "object-cover object-[center_20%] md:object-center" : "object-cover"}
              />
              {vertical && (
                <div className="absolute inset-y-0 left-0 hidden w-1/3 bg-[linear-gradient(90deg,#000,transparent)] md:block" />
              )}
            </div>
          </div>
        );
      })}

      {/* Voile à gauche et en bas pour garder le titre et les commandes lisibles. */}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#0009,transparent_45%),linear-gradient(90deg,#000a,transparent_60%)]" />

      <div className="absolute top-[16%] left-[7%] text-cream md:top-[13%] md:left-[8%]">
        <h1 className="mb-4 text-[clamp(65px,8.5vw,130px)] leading-[.94] font-light tracking-[-3px] md:tracking-[-5px]">
          PETER
          <br />
          MIYALU
        </h1>
        <p className="text-[11px] leading-[1.4] tracking-[4px] text-cream md:text-[15px]">
          {hero.metier[0]}
          <br />
          {hero.metier[1]}
        </p>
      </div>

      <div className="absolute right-[8%] bottom-[7%] left-[8%] flex items-end justify-between">
        {count > 1 ? (
          <div className="flex gap-2.5 pb-2">
            {carrousel.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={hero.afficherImage(i + 1)}
                aria-current={i === index ? "true" : undefined}
                className="flex h-6 items-center border-0 bg-transparent p-0"
              >
                <span
                  className={`block h-px transition-all duration-500 ${
                    i === index ? "w-10 bg-cream" : "w-5 bg-[#f3eee580] hover:bg-cream"
                  }`}
                />
              </button>
            ))}
          </div>
        ) : (
          <span />
        )}
        <a href="#oeuvres" className="group text-center text-[10px] leading-[1.5] tracking-[2px]">
          <span className="mx-auto mb-[15px] flex h-[60px] w-[60px] items-center justify-center rounded-full border text-2xl transition-transform duration-500 group-hover:translate-y-1">
            ↓
          </span>
          {hero.decouvrir[0]}
          <br />
          {hero.decouvrir[1]}
        </a>
      </div>
    </section>
  );
}
