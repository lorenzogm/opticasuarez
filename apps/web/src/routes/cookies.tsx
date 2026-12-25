import { createFileRoute } from "@tanstack/react-router";
import { buildHeadFromSanitySeo } from "~/lib/seo";

export const Route = createFileRoute("/cookies")({
  head: () =>
    buildHeadFromSanitySeo({
      path: "/cookies",
      fallback: {
        title: "Política de cookies | Óptica Suárez",
        description:
          "Conoce el uso de almacenamiento técnico y cookies de analítica de Óptica Suárez y cómo cambiar tu elección.",
      },
    }),
  component: CookiesPage,
});

function CookiesPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-bold text-3xl text-gray-900">Política de cookies</h1>
      <div className="mt-8 space-y-8 text-gray-700">
        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Cómo se obtiene el consentimiento
          </h2>
          <p className="mt-3">
            La analítica está desactivada por defecto. No cargamos Google Tag
            Manager hasta que aceptas expresamente las cookies de analítica.
            Aceptar, rechazar y configurar están disponibles antes de seguir
            navegando; desplazarte por el sitio no supone consentimiento. Puedes
            reabrir el panel o retirar tu elección en cualquier momento desde
            «Configurar cookies» en el pie de página. Al cambiar a rechazo se
            actualiza el estado de consentimiento y se eliminan las cookies de
            Google Analytics accesibles en este dominio.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Almacenamiento técnico de la elección
          </h2>
          <p className="mt-3">
            La preferencia se guarda en el almacenamiento local del navegador
            (localStorage), no en una cookie, con la clave
            <code className="mx-1 rounded bg-gray-100 px-1">
              opticasuarez-cookie-consent
            </code>
            . Solo registra si aceptaste analítica y la fecha de la elección; se
            conserva durante 12 meses y después se solicita de nuevo. Es
            necesario para recordar la elección. Si el almacenamiento no está
            disponible, la analítica permanece desactivada.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Analítica de Google
          </h2>
          <p className="mt-3">
            Tras aceptar, se carga Google Tag Manager, contenedor GTM-57936PD5,
            para gestionar etiquetas de analítica. Google Tag Manager es el
            gestor de etiquetas; las cookies descritas abajo son las que puede
            establecer Google Analytics si está configurado en dicho contenedor.
            La presencia de cada cookie depende de las etiquetas activas y de la
            configuración del contenedor.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th className="border border-gray-300 bg-gray-50 p-3">
                    Cookie o almacenamiento
                  </th>
                  <th className="border border-gray-300 bg-gray-50 p-3">
                    Proveedor y finalidad
                  </th>
                  <th className="border border-gray-300 bg-gray-50 p-3">
                    Duración habitual
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 p-3">
                    <code>localStorage</code>:{" "}
                    <code>opticasuarez-cookie-consent</code>
                  </td>
                  <td className="border border-gray-300 p-3">
                    Óptica Suárez; recordar si se aceptó la analítica. No es una
                    cookie, sino almacenamiento local del navegador.
                  </td>
                  <td className="border border-gray-300 p-3">
                    12 meses desde la elección.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-3">
                    <code>__ff_shopEnabled</code>, <code>__ff_ecommerce</code>
                  </td>
                  <td className="border border-gray-300 p-3">
                    Óptica Suárez; guardar ajustes técnicos de funciones cuando
                    se usa el menú de pruebas de la vista previa.
                  </td>
                  <td className="border border-gray-300 p-3">7 días.</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-3">
                    <code>_ga</code>, <code>_ga_5PKC2Z5L3G</code>,{" "}
                    <code>_ga_*</code>
                  </td>
                  <td className="border border-gray-300 p-3">
                    Google Analytics; distinguir navegadores y mantener el
                    estado de sesión/medición.
                  </td>
                  <td className="border border-gray-300 p-3">
                    Hasta 2 años, según la configuración.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-3">
                    <code>_gid</code>
                  </td>
                  <td className="border border-gray-300 p-3">
                    Google Analytics; distinguir navegadores durante un periodo
                    breve.
                  </td>
                  <td className="border border-gray-300 p-3">24 horas.</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-3">
                    <code>_gat</code>, <code>_gat_*</code>, <code>_gac_*</code>
                  </td>
                  <td className="border border-gray-300 p-3">
                    Google Analytics; limitar solicitudes de medición o
                    conservar información de campaña, según la etiqueta.
                  </td>
                  <td className="border border-gray-300 p-3">
                    Habitualmente 1 minuto para <code>_gat</code>; hasta 90 días
                    para <code>_gac_*</code>.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3">
            Google puede modificar cookies y plazos según sus servicios y la
            configuración aplicada. Los plazos de la tabla son los habituales
            documentados para Google Analytics y pueden variar; revisaremos esta
            información si cambia la configuración. La política de privacidad de
            Google explica su tratamiento de datos.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Cambiar o retirar el consentimiento
          </h2>
          <p className="mt-3">
            Abre «Configurar cookies» en el pie de página para aceptar, rechazar
            o modificar la analítica. Si la rechazas después de haberla
            aceptado, la web actualiza el estado de Google y elimina cookies de
            Analytics que sean accesibles desde el dominio del sitio. Las
            cookies gestionadas exclusivamente por dominios de terceros pueden
            requerir controles del propio proveedor.
          </p>
        </section>
      </div>
    </main>
  );
}
