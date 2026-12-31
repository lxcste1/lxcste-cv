import { render, screen } from "@testing-library/react";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CvDownloads } from "@/components/cv-downloads/CvDownloads";
import { getCvDownloads } from "@/lib/cv-downloads";

describe("CvDownloads", () => {
  it.each(["es", "en"] as const)("shows four distinct downloadable PDFs with %s first", (lang) => {
    render(<CvDownloads lang={lang} />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(4);
    const files = getCvDownloads(lang);
    expect(files[0].locale).toBe(lang);
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      files.flatMap(({ product, frontend }) => [product, frontend]),
    );

    for (const link of links) {
      expect(link).toHaveAttribute("download");
      const localFile = join(process.cwd(), "public", link.getAttribute("href") ?? "");
      expect(existsSync(localFile)).toBe(true);
      expect(readFileSync(localFile).subarray(0, 5).toString()).toBe("%PDF-");
    }
  });
});
