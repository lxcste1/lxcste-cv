import type { Language } from "@/types/language";

const CV_FILES = {
  es: {
    product: "/cv/Lucas_Tello_Product_Engineer_CV_ES_2027.pdf",
    frontend: "/cv/Lucas_Tello_CV_ES_2027.pdf",
  },
  en: {
    product: "/cv/Lucas_Tello_Product_Engineer_CV_EN_2027.pdf",
    frontend: "/cv/Lucas_Tello_CV_EN_2027.pdf",
  },
} as const;

export function getCvDownloads(lang: Language) {
  const locales: Language[] = lang === "es" ? ["es", "en"] : ["en", "es"];

  return locales.map((locale) => ({
    locale,
    product: CV_FILES[locale].product,
    frontend: CV_FILES[locale].frontend,
  }));
}
