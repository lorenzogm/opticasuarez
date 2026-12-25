import { afterEach, describe, expect, it, vi } from "vitest";
import {
  COOKIE_CONSENT_KEY,
  COOKIE_CONSENT_MAX_AGE_MS,
  readCookiePreference,
  removeAnalyticsCookies,
  saveCookiePreference,
} from "./cookie-consent";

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
  clearTestCookies();
  vi.restoreAllMocks();
});

describe("cookie consent storage", () => {
  it("expires choices after at most 12 months", () => {
    const getItem = vi.fn(() =>
      JSON.stringify({
        analytics: true,
        savedAt: 1000,
      })
    );
    const removeItem = vi.fn();
    const storage = { getItem, removeItem, setItem: vi.fn() };

    expect(
      readCookiePreference(storage, 1000 + COOKIE_CONSENT_MAX_AGE_MS)
    ).toBeNull();
    expect(removeItem).toHaveBeenCalledWith(COOKIE_CONSENT_KEY);
  });

  it("keeps analytics denied when browser storage is unavailable", () => {
    const brokenStorage = {
      getItem: () => {
        throw new Error("Storage is blocked");
      },
      removeItem: vi.fn(),
      setItem: () => {
        throw new Error("Storage is blocked");
      },
    };

    expect(readCookiePreference(brokenStorage)).toBeNull();
    expect(saveCookiePreference(true, brokenStorage)).toBeNull();
  });

  it("removes Google Analytics cookies without deleting unrelated cookies", () => {
    setTestCookie("_ga=visitor; path=/");
    setTestCookie("_ga_5PKC2Z5L3G=visitor; path=/");
    setTestCookie("_ga_property=value; path=/");
    setTestCookie("_gid=visitor; path=/");
    setTestCookie("site-preference=value; path=/");

    removeAnalyticsCookies();

    expect(document.cookie).not.toMatch(/(?:^|;\s*)_ga(?:_|=)/);
    expect(document.cookie).not.toMatch(/(?:^|;\s*)_gid=/);
    expect(document.cookie).toContain("site-preference=value");
  });
});
