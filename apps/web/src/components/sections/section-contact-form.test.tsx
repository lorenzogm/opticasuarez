import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import SectionContactForm from "./section-contact-form";

afterEach(cleanup);

describe("SectionContactForm", () => {
  it("explains the existing mailto flow and links to privacy", () => {
    const { container } = render(
      <SectionContactForm section={{ email: "centro@opticasuarezjaen.es" }} />
    );

    expect(container.querySelector("form")?.getAttribute("action")).toBe(
      "mailto:centro@opticasuarezjaen.es"
    );
    expect(screen.getByText(/se abrirá tu aplicación de correo/i)).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: /política de privacidad/i })
        .getAttribute("href")
    ).toBe("/privacidad");
    const privacyConsent = screen.getByRole("checkbox", {
      name: /he leído la información y consiento/i,
    });
    expect(privacyConsent.hasAttribute("required")).toBe(true);
    expect(privacyConsent.hasAttribute("checked")).toBe(false);
  });
});
