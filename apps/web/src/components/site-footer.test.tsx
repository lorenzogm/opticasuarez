import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import SiteFooter from "./site-footer";

afterEach(() => {
  cleanup();
});

describe("SiteFooter", () => {
  it("shows both stores with their contact links", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("region", { name: "Óptica Bulevar" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Óptica Centro" })).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Óptica Bulevar" }).getAttribute("href")
    ).toBe("/bulevar");
    expect(
      screen.getByRole("link", { name: "Óptica Centro" }).getAttribute("href")
    ).toBe("/centro");

    expect(
      screen.getByRole("link", { name: "953-093-062" }).getAttribute("href")
    ).toBe("tel:+34953093062");
    expect(
      screen.getByRole("link", { name: "953-223-180" }).getAttribute("href")
    ).toBe("tel:+34953223180");
  });

  it("links store addresses to Google Maps", () => {
    render(<SiteFooter />);

    expect(
      screen
        .getByRole("link", {
          name: "C. de Canarias, 6, 23009 Jaén (se abre en una nueva ventana)",
        })
        .getAttribute("href")
    ).toBe("https://maps.google.com/maps?q=C.+de+Canarias,+6,+23009+Jaén");
    expect(
      screen
        .getByRole("link", {
          name: "P.º de la Estación, 12, 23003 Jaén (se abre en una nueva ventana)",
        })
        .getAttribute("href")
    ).toBe("https://maps.google.com/maps?q=P.º+de+la+Estación,+12,+23003+Jaén");
  });

  it("exposes semantic footer navigation and legal information", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("contentinfo")).toBeTruthy();
    expect(
      screen.getByRole("navigation", { name: "Enlaces del sitio" })
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Contacto" }).getAttribute("href")
    ).toBe("/contacto");
    expect(
      screen.getByRole("link", { name: "Tests visuales" }).getAttribute("href")
    ).toBe("/tests");
    expect(
      screen
        .getByRole("link", { name: "Test de daltonismo" })
        .getAttribute("href")
    ).toBe("/test-daltonismo");
    expect(
      screen.getByRole("link", { name: "Aviso legal" }).getAttribute("href")
    ).toBe("/aviso-legal");
    expect(
      screen.getByRole("link", { name: "Privacidad" }).getAttribute("href")
    ).toBe("/privacidad");
    expect(
      screen.getByRole("link", { name: "Cookies" }).getAttribute("href")
    ).toBe("/cookies");
    expect(
      screen.getByRole("button", { name: "Configurar cookies" })
    ).toBeTruthy();

    expect(
      screen.getByText(`© ${new Date().getFullYear()} Óptica Suárez`)
    ).toBeTruthy();
  });
});
