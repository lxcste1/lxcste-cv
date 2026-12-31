import type { Metadata } from "next";
import { Header } from "@/components/header/Header";
import { Footer } from "@/components/footer/Footer";
import { translations } from "@/lib/translations";

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ lang: string }> }>): Promise<Metadata> {
  const { lang } = await params;
  const langKey = lang === "es" ? "es" : "en";
  const { title, description } = translations[langKey].metadata;

  return {
    title,
    description,
    openGraph: { title, description, type: "website", locale: langKey === "es" ? "es_ES" : "en_GB" },
  };
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  const langKey = (lang === "es" ? "es" : "en") as "es" | "en";
  const t = translations[langKey];

  return (
    <div lang={langKey}>
      <Header nav={t.nav} lang={langKey} />
      {children}
      <Footer rights={t.footer.rights} />
    </div>
  );
}
