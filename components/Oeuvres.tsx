"use client";

import Image from "next/image";
import { cadrage } from "@/data/images";
import { useState } from "react";
import { filtresOeuvres, oeuvres, sousTitre, type Categorie, type Oeuvre } from "@/data/oeuvres";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionnaires";
import DetailModal, { type Detail } from "./DetailModal";
import TypoVisual from "./TypoVisual";

function versDetail(o: Oeuvre, lang: Locale): Detail {
  return {
    eyebrow: sousTitre(o, lang),
    titre: o.titre,
    texte: o.description?.[lang] ?? null,
    images: o.cover ? [o.cover, ...o.images] : [],
    alt: o.alt[lang],
    cta: true,
  };
}

function Carte({
  oeuvre,
  feature,
  onOpen,
  lang,
}: {
  oeuvre: Oeuvre;
  feature?: boolean;
  onOpen: () => void;
  lang: Locale;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={`group relative w-full overflow-hidden border-0 bg-[#111] p-0 text-left text-white ${
        feature ? "h-[330px] md:h-[390px]" : "h-[260px] md:h-[270px]"
      } after:absolute after:inset-0 after:bg-[linear-gradient(transparent_45%,#000b)] after:content-['']`}
    >
      {oeuvre.cover ? (
        <Image
          src={oeuvre.cover.src}
          alt={oeuvre.alt[lang]}
          fill
          sizes={feature ? "(max-width: 700px) 86vw, 56vw" : "(max-width: 700px) 86vw, 28vw"}
          className={`object-cover ${cadrage(oeuvre.cover)} transition-transform duration-[600ms] group-hover:scale-[1.04]`}
        />
      ) : (
        <div className="absolute inset-0 transition-transform duration-[600ms] group-hover:scale-[1.04]">
          <TypoVisual texte={oeuvre.titre} lang={lang} />
        </div>
      )}
      <span className="absolute bottom-[18px] left-5 z-[1] pr-12 font-serif text-2xl leading-tight">
        {/* Sans image, le titre est déjà au centre du visuel typographique. */}
        {oeuvre.cover && oeuvre.titre}
        <small className="mt-1.5 block font-sans text-[10px] tracking-[.5px]">{sousTitre(oeuvre, lang)}</small>
      </span>
      <b className="absolute right-[18px] bottom-5 z-[2] font-normal transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
        ↗
      </b>
    </button>
  );
}

export default function Oeuvres({ lang }: { lang: Locale }) {
  const { oeuvres: t } = getDict(lang);
  const [filtre, setFiltre] = useState<Categorie | "all">("all");
  const [ouverte, setOuverte] = useState<Detail | null>(null);

  const [vedette, ...autres] = oeuvres;
  const liste = filtre === "all" ? autres : oeuvres.filter((o) => o.categories.includes(filtre));

  return (
    <section id="oeuvres" className="bg-cream px-[7%] py-[55px] text-ink md:px-[8%] md:py-20">
      <div className="md:grid md:grid-cols-[1fr_2fr] md:gap-[30px]">
        <div>
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="section-title mt-5">{t.titre}</h2>
          <i className="my-[25px] block h-px w-[45px] bg-[#777]" />
          <p className="text-sm md:max-w-[230px]">{t.intro}</p>
          <a className="textlink" href="#expositions">
            {t.voirExpositions} <b>→</b>
          </a>
        </div>
        <div className="mt-[30px] md:mt-0">
          <Carte oeuvre={vedette} feature lang={lang} onOpen={() => setOuverte(versDetail(vedette, lang))} />
        </div>
      </div>

      <div
        role="group"
        aria-label={t.filtrer}
        className="mt-10 mb-[30px] flex flex-wrap gap-0 md:mt-[50px] md:gap-2.5"
      >
        {filtresOeuvres.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filtre === f}
            onClick={() => setFiltre(f)}
            className={`border-0 px-3 py-2.5 text-xs transition-colors md:px-[18px] md:py-3 ${
              filtre === f ? "bg-ink text-cream" : "bg-transparent text-inherit hover:bg-[#0b0c0b14]"
            }`}
          >
            {t.filtres[f]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {liste.map((o) => (
          <Carte key={o.slug} oeuvre={o} lang={lang} onOpen={() => setOuverte(versDetail(o, lang))} />
        ))}
      </div>

      <DetailModal detail={ouverte} lang={lang} onClose={() => setOuverte(null)} />
    </section>
  );
}
