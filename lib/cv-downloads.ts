import type { Language } from "@/types/language";

const CV_FILES: Record<Language, string> = {
  es: "/cv/Lucas_Tello_Product_Engineer_CV_ES_2027.pdf",
  en: "/cv/Lucas_Tello_Product_Engineer_CV_EN_2027.pdf",
};

export function getCvDownload(lang: Language): string {
  return CV_FILES[lang];
}
