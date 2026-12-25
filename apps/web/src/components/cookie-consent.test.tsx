import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  COOKIE_CONSENT_KEY,
  COOKIE_SETTINGS_EVENT,
  GTM_SCRIPT_ID,
} from "~/lib/cookie-consent";
import CookieConsent from "./cookie-consent";

function setTestCookie(value: string) {
  // biome-ignore lint/suspicious/noDocumentCookie: jsdom only exposes cookies through document.cookie
  document.cookie = value;
}

function clearTestCookies() {
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    setTestCookie(`${name}=; Max-Age=0; path=/`);
  }
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.getElementById(GTM_SCRIPT_ID)?.remove();
  clearTestCookies();
  (window as Window & { dataLayer?: unknown[] }).dataLayer = undefined;
  (window as Window & { gtag?: (...args: unknown[]) => void }).gtag = undefined;
  vi.restoreAllMocks();
});

describe("CookieConsent", () => {
  it("does not load GTM before an explicit choice and accepts rejection", async () => {
    render(<CookieConsent />);

    expect(await screen.findByRole("button", { name: "Aceptar" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Rechazar" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Configurar" })).toBeTruthy();
    expect(document.getElementById(GTM_SCRIPT_ID)).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Rechazar" }));

    await waitFor(() =>
      expect(
        JSON.parse(localStorage.getItem(COOKIE_CONSENT_KEY) || "{}")
      ).toMatchObject({
        analytics: false,
      })
    );
    expect(document.getElementById(GTM_SCRIPT_ID)).toBeNull();
  });

  it("lets visitors configure analytics before saving a choice", async () => {
    render(<CookieConsent />);
    fireEvent.click(await screen.findByRole("button", { name: "Configurar" }));

    const analyticsChoice = screen.getByRole("checkbox", {
      name: "Permitir cookies de analítica",
    });
    expect(analyticsChoice).not.toBeChecked();
    fireEvent.click(analyticsChoice);
    fireEvent.click(
      screen.getByRole("button", { name: "Guardar preferencias" })
    );

    await waitFor(() =>
      expect(document.getElementById(GTM_SCRIPT_ID)).not.toBeNull()
    );
    expect(
      JSON.parse(localStorage.getItem(COOKIE_CONSENT_KEY) || "{}")
    ).toMatchObject({ analytics: true });
  });

  it("loads GTM only after analytics is accepted and reuses it after revocation", async () => {
    render(<CookieConsent />);
    fireEvent.click(await screen.findByRole("button", { name: "Aceptar" }));

    await waitFor(() =>
      expect(document.getElementById(GTM_SCRIPT_ID)).not.toBeNull()
    );
    const gtmScript = document.getElementById(GTM_SCRIPT_ID);
    expect((gtmScript as HTMLScriptElement).src).toContain(
      "googletagmanager.com/gtm.js"
    );
    gtmScript?.dispatchEvent(new Event("load"));

    setTestCookie("_ga=visitor; path=/");
    window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
    fireEvent.click(await screen.findByRole("button", { name: "Rechazar" }));

    await waitFor(() =>
      expect(
        JSON.parse(localStorage.getItem(COOKIE_CONSENT_KEY) || "{}")
      ).toMatchObject({
        analytics: false,
      })
    );
    expect(document.cookie).not.toContain("_ga=");
    expect(document.querySelectorAll(`#${GTM_SCRIPT_ID}`)).toHaveLength(1);

    const dataLayer = (window as Window & { dataLayer?: unknown[] }).dataLayer;
    expect(JSON.stringify(dataLayer)).toContain('"analytics_storage":"denied"');

    window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
    fireEvent.click(await screen.findByRole("button", { name: "Aceptar" }));
    await waitFor(() =>
      expect(document.querySelectorAll(`#${GTM_SCRIPT_ID}`)).toHaveLength(1)
    );
  });

  it("cancels a GTM request that has not loaded when consent is revoked", async () => {
    render(<CookieConsent />);
    fireEvent.click(await screen.findByRole("button", { name: "Aceptar" }));
    expect(document.getElementById(GTM_SCRIPT_ID)).not.toBeNull();

    window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
    fireEvent.click(await screen.findByRole("button", { name: "Rechazar" }));

    await waitFor(() =>
      expect(document.getElementById(GTM_SCRIPT_ID)).toBeNull()
    );
  });

  it("keeps analytics disabled if a preference cannot be stored", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage is blocked");
    });
    render(<CookieConsent />);
    fireEvent.click(await screen.findByRole("button", { name: "Aceptar" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "La analítica permanecerá desactivada"
    );
    expect(document.getElementById(GTM_SCRIPT_ID)).toBeNull();
  });
});
