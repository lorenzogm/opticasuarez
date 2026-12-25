import { createFileRoute } from "@tanstack/react-router";
import { buildHeadFromSanitySeo } from "~/lib/seo";

export const Route = createFileRoute("/privacidad")({
  head: () =>
    buildHeadFromSanitySeo({
      path: "/privacidad",
      fallback: {
        title: "Política de privacidad | Óptica Suárez",
        description:
          "Información sobre el uso y la protección de los datos personales enviados a Óptica Suárez.",
      },
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-bold text-3xl text-gray-900">
        Política de privacidad
      </h1>
      <div className="mt-8 space-y-8 text-gray-700">
        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Responsable del tratamiento
          </h2>
          <p className="mt-3">
            Juan Pedro Toledano Bermejo (NIF 77340653-W), titular y prestador
            que opera bajo el nombre Óptica Suárez. Para consultas sobre tus
            datos:{" "}
            <a className="underline" href="mailto:info@opticasuarezjaen.es">
              info@opticasuarezjaen.es
            </a>
            . Puedes dirigirte también al centro que atiende tu solicitud:
            <a
              className="ml-1 underline"
              href="mailto:bulevar@opticasuarezjaen.es"
            >
              Óptica Bulevar
            </a>
            {" · "}
            <a className="underline" href="mailto:centro@opticasuarezjaen.es">
              Óptica Centro
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Datos y finalidades
          </h2>
          <p className="mt-3">
            En el formulario de contacto puedes facilitar nombre, email,
            teléfono y el contenido de tu mensaje para que podamos atenderlo y
            responderte. En la solicitud de cita se piden datos de contacto,
            centro, tipo de cita, fecha y franja preferidas y edad; las
            observaciones son opcionales. Utilizamos esos datos para gestionar y
            responder la solicitud de contacto o cita. No incluyas en las
            observaciones información de salud que no sea necesaria.
          </p>
          <p className="mt-3">
            El envío de cada formulario requiere que marques una casilla no
            premarcada, mediante la que manifiestas tu consentimiento para
            tratar los datos con esa finalidad (art. 6.1.a del RGPD). Para
            gestionar una cita, también aplicamos, a petición tuya, medidas
            precontractuales (art. 6.1.b). Si incluyes datos de salud, su
            tratamiento se basa en tu consentimiento explícito (art. 9.2.a del
            RGPD); no incluyas información de salud que no sea necesaria. La
            analítica del sitio es opcional y no condiciona el envío de
            consultas ni la solicitud de citas.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Destinatarios y conservación
          </h2>
          <p className="mt-3">
            Las solicitudes de cita se envían al centro elegido y se procesan
            mediante Resend, servicio de envío de correo utilizado por la web;
            si facilitas un email, también puede utilizarse para enviarte la
            confirmación de recepción. El formulario de contacto abre la
            aplicación de correo de tu dispositivo para que envíes el mensaje.
          </p>
          <p className="mt-3">
            Si aceptas las cookies de analítica, Google puede recibir datos de
            navegación mediante las etiquetas de Google Analytics gestionadas
            por Google Tag Manager. Consulta la{" "}
            <a
              className="underline"
              href="https://policies.google.com/privacy"
              rel="noopener noreferrer"
              target="_blank"
            >
              política de privacidad de Google
            </a>{" "}
            para más información sobre su tratamiento.
          </p>
          <p className="mt-3">
            Las consultas se conservan hasta que se responden y se cierra la
            gestión. Los datos de una solicitud de cita se conservan hasta
            completar su atención. Después, se suprimen o bloquean durante los
            plazos de prescripción de responsabilidades que resulten aplicables;
            finalizados esos plazos, se eliminan.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 text-xl">Tus derechos</h2>
          <p className="mt-3">
            Puedes solicitar acceso, rectificación, supresión, limitación u
            oposición al tratamiento, así como portabilidad cuando proceda, y
            retirar el consentimiento para tratamientos basados en él. Para
            ejercer tus derechos, escribe a{" "}
            <a className="underline" href="mailto:info@opticasuarezjaen.es">
              info@opticasuarezjaen.es
            </a>
            , indicando qué derecho deseas ejercer y cómo podemos identificar
            razonablemente la solicitud. También puedes presentar una
            reclamación ante la Agencia Española de Protección de Datos (AEPD).
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-gray-900 text-xl">
            Información sobre cookies
          </h2>
          <p className="mt-3">
            La información sobre cookies, almacenamiento local, proveedores,
            duración y cómo cambiar o retirar tu elección está en la{" "}
            <a className="underline" href="/cookies">
              política de cookies
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
