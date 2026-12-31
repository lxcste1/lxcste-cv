import { render, screen } from "@testing-library/react";
import { Header } from "@/components/header/Header";
import { translations } from "@/lib/translations";

jest.mock("@/components/mobile-menu/MobileMenu", () => ({
  MobileMenu: () => null,
}));

describe("Header CV download", () => {
  it.each([
    ["es", "/cv/Lucas_Tello_Product_Engineer_CV_ES_2027.pdf"],
    ["en", "/cv/Lucas_Tello_Product_Engineer_CV_EN_2027.pdf"],
  ] as const)("downloads only the Product Engineer CV for %s", (lang, href) => {
    render(<Header nav={translations[lang].nav} lang={lang} />);
    const link = screen.getByRole("link", { name: translations[lang].cv.download });
    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("download");
    expect(document.querySelectorAll("a[download]")).toHaveLength(1);
  });
});
