"use client";

import Image from "next/image";
import { cadrage } from "@/data/images";
import { useState } from "react";
import { expositions, filtresExpositions, type Exposition } from "@/data/expositions";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionnaires";
import DetailModal, { type Detail } from "./DetailModal";
import TypoVisual from "./TypoVisual";

type Filtre = (typeof filtresExpositions)[number];

const correspond = (e: Exposition, f: Filtre) =>
  f === "all" || (f === "exposition" ? e.type === "exposition" : e.type !== "exposition");

const repere = (e: Exposition, lang: Locale) =>
  [e.annee[lang], e.lieu[lang], getDict(lang).expositions.types[e.type]].filter(Boolean).join(" · ");

function versDetail(e: Exposition, lang: Locale): Detail {
  return {
    eyebrow: repere(e, lang),
    titre: e.titre[lang],
    texte: e.detail?.[lang] ?? null,
    images: e.image ? [e.image] : [],
    alt: e.titre[lang],
  };
}

export default function Expositions({ lang }: { lang: Locale }) {
  const { expositions: t } = getDict(lang);
  const [filtre, setFiltre] = useState<Filtre>("all");
  const [ouverte, setOuverte] = useState<Detail | null>(null);

  return (
    <section id="expositions" className="px-[7%] py-[55px] md:px-[8%] md:py-20">
      <div className="flex flex-col items-start gap-0 md:flex-row md:items-center md:justify-between md:gap-[25px]">
        <h2 className="section-title">{t.titre}</h2>
        <p className="mb-6 text-[13px] md:mb-[28px]">
          {t.intro[0]}
          <br className="hidden md:block" /> {t.intro[1]}
        </p>
      </div>

      <div role="group" aria-label={t.filtrer} className="mb-[30px] flex flex-wrap gap-0 md:gap-2.5">
        {filtresExpositions.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filtre === f}
            onClick={() => setFiltre(f)}
            className={`border-0 px-3 py-2.5 text-xs transition-colors md:px-[18px] md:py-3 ${
              filtre === f ? "bg-cream text-[#111]" : "bg-transparent text-inherit hover:bg-[#f3eee51a]"
            }`}
          >
            {t.filtres[f]}
          </button>
        ))}
      </div>

      <ul>
        {expositions.map((e) => (
          <li key={`${e.annee.fr}-${e.titre.fr}`} hidden={!correspond(e, filtre)}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOuverte(versDetail(e, lang))}
              className="group flex w-full items-center gap-[18px] border-0 border-b border-[#383838] bg-transparent py-4 text-left text-inherit md:gap-10"
            >
              <span className="relative block h-[100px] w-[40%] shrink-0 overflow-hidden md:h-[150px] md:w-[35%]">
                {e.image ? (
                  <Image
                    src={e.image.src}
                    alt={t.altVisuel(e.titre[lang])}
                    fill
                    sizes="(max-width: 700px) 40vw, 30vw"
                    className={`object-cover ${cadrage(e.image)} transition-transform duration-[600ms] group-hover:scale-[1.04]`}
                  />
                ) : (
                  <TypoVisual texte={e.annee[lang]} label={e.titre[lang]} petit lang={lang} />
                )}
              </span>
              <span className="min-w-0 font-serif text-[21px] leading-tight md:text-[30px]">
                {e.titre[lang]}
                <small className="mt-3.5 block font-sans text-[11px] tracking-[.5px] text-[#aaa]">{repere(e, lang)}</small>
                {e.detail && (
                  <small className="mt-1.5 hidden font-sans text-[12px] tracking-[.3px] md:block">{e.detail[lang]}</small>
                )}
              </span>
              <b className="mr-[15px] ml-auto text-2xl font-normal transition-transform duration-300 group-hover:rotate-90">
                +
              </b>
            </button>
          </li>
        ))}
      </ul>

      <DetailModal detail={ouverte} lang={lang} onClose={() => setOuverte(null)} />
    </section>
  );
}
