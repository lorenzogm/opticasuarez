import contactContent from "~/content/contacto.json" with { type: "json" };
import { requestCookieSettings } from "~/lib/cookie-consent";

const footerLinks = [
  { label: "Inicio", to: "/" },
  { label: "Quiénes somos", to: "/quienes-somos" },
  { label: "Contacto", to: "/contacto" },
  { label: "Blog", to: "/blog" },
  { label: "Tests visuales", to: "/tests" },
  { label: "Test de daltonismo", to: "/test-daltonismo" },
  { label: "Pedir cita", to: "/cita" },
  { label: "Aviso legal", to: "/aviso-legal" },
  { label: "Privacidad", to: "/privacidad" },
  { label: "Cookies", to: "/cookies" },
] as const;

const locationPagePaths: Record<string, string> = {
  "Óptica Bulevar": "/bulevar",
  "Óptica Centro": "/centro",
};

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-gray-900 text-white">
      <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <section aria-labelledby="footer-brand-heading" className="space-y-4">
            <h2 className="font-semibold text-2xl" id="footer-brand-heading">
              Óptica Suárez
            </h2>
            <p className="text-gray-300 text-sm">
              Más de 80 años cuidando tu visión en Jaén.
            </p>
            <nav aria-label="Enlaces del sitio">
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.to}>
                    <a
                      className="text-sm text-white hover:text-gray-200"
                      href={link.to}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              className="text-left text-sm text-white underline hover:text-gray-200"
              onClick={requestCookieSettings}
              type="button"
            >
              Configurar cookies
            </button>
          </section>

          {contactContent.locations.locations.map((location) => (
            <section aria-label={location.name} key={location.name}>
              <p className="font-semibold text-xl">
                {locationPagePaths[location.name] ? (
                  <a
                    className="hover:text-gray-200"
                    href={locationPagePaths[location.name]}
                  >
                    {location.name}
                  </a>
                ) : (
                  location.name
                )}
              </p>
              <address className="mt-4 not-italic">
                <p className="text-gray-300 text-sm">
                  <a
                    aria-label={`${location.address} (se abre en una nueva ventana)`}
                    className="hover:text-gray-200"
                    href={location.mapUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {location.address}
                  </a>
                </p>
                <p className="mt-2 text-gray-300 text-sm">
                  {location.schedule.weekdays}:{" "}
                  {location.schedule.weekdaysHours}
                </p>
                <p className="text-gray-300 text-sm">
                  {location.schedule.saturday}:{" "}
                  {location.schedule.saturdayHours}
                </p>
                <p className="mt-3">
                  <a
                    className="text-sm hover:text-gray-200"
                    href={location.phoneUrl}
                  >
                    {location.phone}
                  </a>
                </p>
                <p>
                  <a
                    className="text-sm hover:text-gray-200"
                    href={`mailto:${location.email}`}
                  >
                    {location.email}
                  </a>
                </p>
              </address>
            </section>
          ))}
        </div>
      </div>
      <div className="border-gray-800 border-t px-4 py-4">
        <p className="text-center text-gray-400 text-sm">
          © {currentYear} Óptica Suárez
        </p>
      </div>
    </footer>
  );
}
