"use client";

import Image from "next/image";
import { cadrage } from "@/data/images";
import { useState } from "react";
import { actualites, type Actualite } from "@/data/actualites";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionnaires";
import DetailModal, { type Detail } from "./DetailModal";

function versDetail(a: Actualite, lang: Locale): Detail {
  return {
    eyebrow: a.repere[lang],
    titre: a.titre[lang],
    texte: a.detail[lang],
    images: a.images,
    alt: a.alt[lang],
  };
}

export default function Actualites({ lang }: { lang: Locale }) {
  const { actualites: t } = getDict(lang);
  const [ouverte, setOuverte] = useState<Detail | null>(null);

  return (
    <section id="actualites" className="bg-cream px-[7%] py-[55px] text-ink md:px-[8%] md:py-20">
      <div className="flex flex-col items-start md:flex-row md:items-center md:justify-between md:gap-[25px]">
        <h2 className="section-title">{t.titre}</h2>
        <span className="eyebrow mb-7 md:mb-0">{t.eyebrow}</span>
      </div>
      <div className="grid grid-cols-1 gap-[25px] md:grid-cols-3">
        {actualites.map((a) => {
          const visuel = a.images[0];
          return (
            <button
              key={a.titre.fr}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOuverte(versDetail(a, lang))}
              className="group relative flex flex-col justify-start border-0 bg-[#ffffff45] p-0 pb-5 text-left text-inherit"
            >
              <span className="relative block h-[260px] overflow-hidden md:h-[230px]">
                {visuel && (
                  <Image
                    src={visuel.src}
                    alt={a.alt[lang]}
                    fill
                    sizes="(max-width: 700px) 86vw, 28vw"
                    className={`object-cover ${cadrage(visuel)} transition-transform duration-[600ms] group-hover:scale-[1.04]`}
                  />
                )}
              </span>
              <small className="mx-[18px] mt-[15px] block text-[9px] tracking-[.5px] text-[#666]">
                {a.repere[lang]}
              </small>
              <span className="mx-[18px] my-[15px] block pr-6 font-serif text-[25px] leading-tight">{a.titre[lang]}</span>
              <span className="mx-[18px] block text-[13px]">{a.texte[lang]}</span>
              <b
                aria-hidden="true"
                className="absolute right-[18px] bottom-5 font-normal transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              >
                ↗
              </b>
            </button>
          );
        })}
      </div>

      <DetailModal detail={ouverte} lang={lang} onClose={() => setOuverte(null)} />
    </section>
  );
}
