import { render, screen } from "@testing-library/react";
import { ContactInfo } from "@/components/contact-info/ContactInfo";
import { translations } from "@/lib/translations";

describe("ContactInfo", () => {
  it.each(["es", "en"] as const)("shows the Spanish phone in %s", (lang) => {
    render(<ContactInfo labels={translations[lang].contact.info} />);
    expect(screen.getByRole("link", { name: "+34 647 11 76 01" })).toHaveAttribute("href", "tel:+34647117601");
    expect(screen.getByText(translations[lang].contact.info.locationValue)).toBeInTheDocument();
  });
});
