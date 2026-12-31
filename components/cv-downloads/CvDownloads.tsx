import { Download } from "lucide-react";
import { getCvDownloads } from "@/lib/cv-downloads";
import { translations } from "@/lib/translations";
import type { CvDownloadsProps } from "@/types/components/CvDownloadsProps";

export function CvDownloads({ lang }: Readonly<CvDownloadsProps>) {
  const t = translations[lang].cv;

  return (
    <section id="cv" className="section scroll-mt-24" aria-labelledby="cv-title">
      <div className="section-heading">
        <span>CV / PDF</span>
        <div>
          <h2 id="cv-title">{t.title}</h2>
          <p className="mt-4 text-muted-foreground">{t.description}</p>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {getCvDownloads(lang).map(({ locale, product, frontend }) => (
          <div key={locale} className="border border-border p-5 space-y-3">
            <h3 className="font-semibold">{t[locale]}</h3>
            <a className="button button-primary w-full justify-between" href={product} download aria-label={`${t.download}: ${t.product} (${t[locale]})`}>
              {t.product} <Download size={16} aria-hidden="true" />
            </a>
            <a className="button button-quiet w-full justify-between" href={frontend} download aria-label={`${t.download}: ${t.frontend} (${t[locale]})`}>
              {t.frontend} <Download size={16} aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
