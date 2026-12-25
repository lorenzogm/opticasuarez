import { createFileRoute } from "@tanstack/react-router";
import { buildHeadFromSanitySeo } from "~/lib/seo";

export const Route = createFileRoute("/aviso-legal")({
  head: () =>
    buildHeadFromSanitySeo({
      path: "/aviso-legal",
      fallback: {
        title: "Aviso legal | Óptica Suárez",
        description:
          "Información sobre el titular y las condiciones de uso del sitio web de Óptica Suárez.",
      },
    }),
  component: LegalNoticePage,
});

function LegalNoticePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-bold text-3xl text-gray-900">Aviso legal</h1>
      <div className="mt-8 space-y-8 text-gray-700">
        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Titular de este sitio
          </h2>
          <dl className="mt-3 space-y-2">
            <div>
              <dt className="inline font-medium">Titular y prestador: </dt>
              <dd className="inline">Juan Pedro Toledano Bermejo.</dd>
            </div>
            <div>
              <dt className="inline font-medium">NIF: </dt>
              <dd className="inline">77340653-W.</dd>
            </div>
            <div>
              <dt className="inline font-medium">Actividad profesional: </dt>
              <dd className="inline">
                Diplomado en Óptica y Optometría, colegiado n.º 19.351.
              </dd>
            </div>
            <div>
              <dt className="inline font-medium">Nombre comercial: </dt>
              <dd className="inline">Óptica Suárez.</dd>
            </div>
            <div>
              <dt className="inline font-medium">Contacto: </dt>
              <dd className="inline">
                <a className="underline" href="mailto:info@opticasuarezjaen.es">
                  info@opticasuarezjaen.es
                </a>
                {" · "}
                <a className="underline" href="tel:+34953093062">
                  953 093 062
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Centros de atención
          </h2>
          <address className="mt-3 space-y-3 not-italic">
            <p>
              <strong>Óptica Bulevar:</strong> C. de Canarias, 6, 23009 Jaén.{" "}
              <a className="underline" href="tel:+34953093062">
                953 093 062
              </a>
              {" · "}
              <a
                className="underline"
                href="mailto:bulevar@opticasuarezjaen.es"
              >
                bulevar@opticasuarezjaen.es
              </a>
            </p>
            <p>
              <strong>Óptica Centro:</strong> P.º de la Estación, 12, 23003
              Jaén.{" "}
              <a className="underline" href="tel:+34953223180">
                953 223 180
              </a>
              {" · "}
              <a className="underline" href="mailto:centro@opticasuarezjaen.es">
                centro@opticasuarezjaen.es
              </a>
            </p>
          </address>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Condiciones de uso
          </h2>
          <p className="mt-3">
            El acceso y uso de este sitio deben realizarse conforme a la
            legislación vigente y sin perjudicar su funcionamiento ni los
            derechos de otras personas. La información del sitio es de carácter
            general; para consultas sobre un servicio o una cita, contacta
            directamente con uno de los centros.
          </p>
          <p className="mt-3">
            Para comunicar incidencias relacionadas con el sitio o sus
            contenidos, puedes escribir a{" "}
            <a className="underline" href="mailto:info@opticasuarezjaen.es">
              info@opticasuarezjaen.es
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
