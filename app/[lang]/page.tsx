import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Oeuvres from "@/components/Oeuvres";
import Expositions from "@/components/Expositions";
import APropos from "@/components/APropos";
import Actualites from "@/components/Actualites";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RetourEnHaut from "@/components/RetourEnHaut";
import { hasLocale } from "@/i18n/config";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <Header lang={lang} />
      <main>
        <Hero lang={lang} />
        <Oeuvres lang={lang} />
        <Expositions lang={lang} />
        <APropos lang={lang} />
        <Actualites lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <RetourEnHaut lang={lang} />
    </>
  );
}
