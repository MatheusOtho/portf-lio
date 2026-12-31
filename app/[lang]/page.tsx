import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Portfolio, { titles } from "../Portfolio";
import Effects from "../Effects";
import { base, languages } from "../site";
type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params,
    en = lang === "en";
  const title = "Matheus Otho · " + titles[+en];
  const description = en
    ? "Software Engineering, DevSecOps, GRC, IT Audit and Internal Controls. Open to internships."
    : "Engenharia de Software, DevSecOps, GRC, Auditoria de TI e Controles Internos. Disponível para estágio.";
  return {
    metadataBase: base,
    title,
    description,
    icons: { icon: "/mo.svg" },
    alternates: { canonical: "/" + lang, languages },
    openGraph: {
      type: "website",
      url: "/" + lang,
      title,
      description,
      locale: en ? "en_US" : "pt_BR",
    },
  };
}
export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!["pt", "en"].includes(lang)) notFound();
  return (
    <>
      <Portfolio en={lang === "en"} />
      <Effects />
    </>
  );
}
