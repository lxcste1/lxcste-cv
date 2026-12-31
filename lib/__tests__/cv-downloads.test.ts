import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { getCvDownload } from "@/lib/cv-downloads";

describe("Product Engineer CV files", () => {
  it.each(["es", "en"] as const)("resolves the existing %s PDF", (lang) => {
    const href = getCvDownload(lang);
    expect(href).toBe(`/cv/Lucas_Tello_Product_Engineer_CV_${lang.toUpperCase()}_2027.pdf`);
    expect(readFileSync(join(process.cwd(), "public", href)).subarray(0, 5).toString()).toBe("%PDF-");
  });

  it("only publishes the two Product Engineer PDFs", () => {
    expect(readdirSync(join(process.cwd(), "public/cv")).sort()).toEqual([
      "Lucas_Tello_Product_Engineer_CV_EN_2027.pdf",
      "Lucas_Tello_Product_Engineer_CV_ES_2027.pdf",
    ]);
  });
});
