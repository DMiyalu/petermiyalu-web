import Image from "next/image";
import { biographie } from "@/data/biographie";
import { demarche } from "@/data/demarche";
import { portraitOfficiel } from "@/data/images";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionnaires";

export default function APropos({ lang }: { lang: Locale }) {
  const { apropos } = getDict(lang);
  // Biographie puis démarche artistique, à la suite, sans sous-titre.
  const paragraphes = [...biographie, ...demarche];

  return (
    <section
      id="apropos"
      className="grid grid-cols-1 px-[7%] py-[55px] md:grid-cols-[1fr_1.2fr] md:items-start md:gap-[8%] md:px-[8%] md:py-20"
    >
      {portraitOfficiel && (
        <div className="relative h-[430px] w-full md:sticky md:top-24 md:h-[590px]">
          <Image
            src={portraitOfficiel.src}
            alt={apropos.alt}
            fill
            sizes="(max-width: 700px) 86vw, 38vw"
            className="object-cover object-top"
          />
        </div>
      )}

      <div className="mt-[35px] md:mt-0">
        <h2 className="section-title">{apropos.titre}</h2>
        <div className="max-w-[560px] text-sm">
          {paragraphes.map((p, i) => (
            <p key={i} className="mb-4 text-justify hyphens-auto">
              {p[lang]}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
