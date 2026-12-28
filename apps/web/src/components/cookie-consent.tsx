import { useEffect, useState } from "react";
import {
  COOKIE_SETTINGS_EVENT,
  loadGoogleTagManager,
  readCookiePreference,
  revokeGoogleTagManagerConsent,
  saveCookiePreference,
} from "~/lib/cookie-consent";

const GTM_CONTAINER_ID = "GTM-57936PD5";

export default function CookieConsent() {
  const [preference, setPreference] = useState<{
    analytics: boolean;
    savedAt: number;
  } | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    const storedPreference = readCookiePreference();
    setPreference(storedPreference);
    setAnalyticsEnabled(storedPreference?.analytics ?? false);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }
    if (preference?.analytics) {
      loadGoogleTagManager(GTM_CONTAINER_ID);
    } else {
      revokeGoogleTagManagerConsent();
    }
  }, [isReady, preference]);

  useEffect(() => {
    const openSettings = () => {
      setAnalyticsEnabled(preference?.analytics ?? false);
      setStorageError(false);
      setIsConfiguring(true);
    };
    window.addEventListener(COOKIE_SETTINGS_EVENT, openSettings);
    return () =>
      window.removeEventListener(COOKIE_SETTINGS_EVENT, openSettings);
  }, [preference]);

  const choosePreference = (analytics: boolean) => {
    const savedPreference = saveCookiePreference(analytics);
    setStorageError(!savedPreference);
    if (analytics && !savedPreference) {
      setAnalyticsEnabled(false);
      return;
    }

    setPreference(savedPreference ?? { analytics: false, savedAt: Date.now() });
    setAnalyticsEnabled(false);
    if (savedPreference) {
      setIsConfiguring(false);
    }
  };

  if (!isReady || (preference && !isConfiguring && !storageError)) {
    return null;
  }

  return (
    <section
      aria-labelledby="cookie-consent-heading"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-3xl rounded-xl border border-gray-200 bg-white p-4 text-gray-900 shadow-2xl sm:p-6"
    >
      <h2 className="font-semibold text-lg" id="cookie-consent-heading">
        {isConfiguring ? "Configura tus preferencias" : "Uso de cookies"}
      </h2>
      <p className="mt-2 text-gray-700 text-sm">
        Usamos almacenamiento técnico para recordar tu elección. La analítica
        está desactivada hasta que la aceptes; seguir navegando no implica
        consentimiento. Puedes cambiar tu decisión desde el pie de página.{" "}
        <a className="text-blue-800 underline" href="/cookies">
          Más información sobre cookies
        </a>
        .
      </p>

      {isConfiguring ? (
        <div className="mt-4">
          <p className="text-gray-700 text-sm">
            Las cookies técnicas necesarias no se pueden desactivar.
          </p>
          <label
            className="mt-3 flex items-start gap-3 text-sm"
            htmlFor="analytics-consent"
          >
            <input
              checked={analyticsEnabled}
              className="mt-1 h-4 w-4"
              id="analytics-consent"
              onChange={(event) => setAnalyticsEnabled(event.target.checked)}
              type="checkbox"
            />
            <span>Permitir cookies de analítica</span>
          </label>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            <button
              className="rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
              onClick={() => choosePreference(analyticsEnabled)}
              type="button"
            >
              Guardar preferencias
            </button>
            <button
              className="rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
              onClick={() => choosePreference(true)}
              type="button"
            >
              Aceptar
            </button>
            <button
              className="rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
              onClick={() => choosePreference(false)}
              type="button"
            >
              Rechazar
            </button>
          </div>
          <button
            className="mt-3 text-blue-800 text-sm underline"
            onClick={() => {
              setIsConfiguring(false);
              setStorageError(false);
            }}
            type="button"
          >
            Volver
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <button
            className="rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
            onClick={() => choosePreference(true)}
            type="button"
          >
            Aceptar
          </button>
          <button
            className="rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
            onClick={() => choosePreference(false)}
            type="button"
          >
            Rechazar
          </button>
          <button
            className="rounded-lg border border-blue-700 px-4 py-3 font-semibold text-blue-800 hover:bg-blue-50"
            onClick={() => {
              setAnalyticsEnabled(preference?.analytics ?? false);
              setIsConfiguring(true);
            }}
            type="button"
          >
            Configurar
          </button>
        </div>
      )}
      {storageError && (
        <p className="mt-3 text-red-700 text-sm" role="alert">
          No se pudo guardar tu elección. La analítica permanecerá desactivada
          hasta que la preferencia pueda guardarse.
        </p>
      )}
    </section>
  );
}
