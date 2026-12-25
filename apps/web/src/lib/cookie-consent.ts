export const COOKIE_CONSENT_KEY = "opticasuarez-cookie-consent";
export const COOKIE_CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
export const COOKIE_SETTINGS_EVENT = "opticasuarez:open-cookie-settings";
export const GTM_SCRIPT_ID = "opticasuarez-gtm-script";

export interface CookiePreference {
  analytics: boolean;
  savedAt: number;
}

type CookieStorage = Pick<Storage, "getItem" | "removeItem" | "setItem">;

function resolveStorage(storage?: CookieStorage | null) {
  if (storage !== undefined) {
    return storage;
  }
  return typeof window === "undefined" ? null : window.localStorage;
}

export function readCookiePreference(
  storage?: CookieStorage | null,
  now = Date.now()
): CookiePreference | null {
  try {
    const resolvedStorage = resolveStorage(storage);
    const storedValue = resolvedStorage?.getItem(COOKIE_CONSENT_KEY);
    if (!storedValue) {
      return null;
    }

    const parsed: unknown = JSON.parse(storedValue);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("analytics" in parsed) ||
      typeof parsed.analytics !== "boolean" ||
      !("savedAt" in parsed) ||
      typeof parsed.savedAt !== "number" ||
      !Number.isFinite(parsed.savedAt) ||
      parsed.savedAt > now ||
      now - parsed.savedAt >= COOKIE_CONSENT_MAX_AGE_MS
    ) {
      resolvedStorage?.removeItem(COOKIE_CONSENT_KEY);
      return null;
    }

    return { analytics: parsed.analytics, savedAt: parsed.savedAt };
  } catch {
    return null;
  }
}

export function saveCookiePreference(
  analytics: boolean,
  storage?: CookieStorage | null,
  now = Date.now()
): CookiePreference | null {
  try {
    const resolvedStorage = resolveStorage(storage);
    if (!resolvedStorage) {
      return null;
    }

    const preference = { analytics, savedAt: now };
    resolvedStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(preference));
    return preference;
  } catch {
    if (!analytics) {
      try {
        resolveStorage(storage)?.removeItem(COOKIE_CONSENT_KEY);
      } catch {
        // Keep analytics disabled in memory when persistence is unavailable.
      }
    }
    return null;
  }
}

const analyticsCookieName = /^_(?:ga(?:_[^=]+)?|gid|gat(?:_[^=]+)?|gac_[^=]+)$/;

export function removeAnalyticsCookies(documentRef?: Document) {
  if (typeof document === "undefined" && !documentRef) {
    return;
  }

  try {
    const currentDocument = documentRef ?? document;
    const hostname = currentDocument.location.hostname;
    const rootDomain = hostname.startsWith("www.")
      ? hostname.slice(4)
      : hostname;
    const domains = Array.from(new Set([hostname, rootDomain]));
    const cookieNames = currentDocument.cookie
      .split(";")
      .map((cookie) => cookie.trim().split("=")[0])
      .filter((name) => analyticsCookieName.test(name));

    for (const name of cookieNames) {
      currentDocument.cookie = `${name}=; Max-Age=0; path=/`;
      for (const domain of domains) {
        currentDocument.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
        currentDocument.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
      }
    }
  } catch {
    // Cookie deletion is best-effort; the consent state remains denied.
  }
}

type Gtag = (...args: unknown[]) => void;

interface GtmWindow extends Window {
  dataLayer?: unknown[];
  gtag?: Gtag;
}

const deniedConsent = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

const grantedConsent = {
  analytics_storage: "granted",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

function getGtag(windowRef: GtmWindow): Gtag {
  windowRef.dataLayer ??= [];
  windowRef.gtag ??= (...args) => windowRef.dataLayer?.push(args);
  return windowRef.gtag;
}

export function loadGoogleTagManager(containerId: string) {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  const gtmWindow = window as GtmWindow;
  const gtag = getGtag(gtmWindow);
  gtag("consent", "default", deniedConsent);
  gtag("consent", "update", grantedConsent);

  if (document.getElementById(GTM_SCRIPT_ID)) {
    return;
  }

  gtmWindow.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.id = GTM_SCRIPT_ID;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
  script.addEventListener(
    "load",
    () => {
      script.dataset.loaded = "true";
    },
    { once: true }
  );
  script.addEventListener("error", () => script.remove(), { once: true });
  document.head.append(script);
}

export function revokeGoogleTagManagerConsent() {
  if (typeof document === "undefined") {
    return;
  }

  const script = document.getElementById(GTM_SCRIPT_ID);
  if (script && typeof window !== "undefined") {
    getGtag(window as GtmWindow)("consent", "update", deniedConsent);
    if (script.dataset.loaded !== "true") {
      script.remove();
    }
  }
  removeAnalyticsCookies(document);
}

export function requestCookieSettings() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
  }
}
