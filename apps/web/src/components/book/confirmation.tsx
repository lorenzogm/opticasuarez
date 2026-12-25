import { Link, useLocation, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { submitBooking } from "~/actions/submit-booking";
import { Button } from "~/components/button";
import ProgressIndicator from "~/components/progress-indicator";
import { Text } from "~/components/text";

const appointmentTypes = {
  "phone-consultation": "Cita telefónica",
  "refraction-exam": "Cita refracción",
  "visual-efficiency-eval": "Cita Evaluación de eficacia visual",
  "child-exam": "Cita Examen Infantil",
  "contact-lens": "Cita Contactología",
  "sports-vision": "Cita Visión Deportiva",
};

const appointmentDurations = {
  "phone-consultation": "10 minutos",
  "refraction-exam": "30 minutos",
  "visual-efficiency-eval": "60 minutos",
  "child-exam": "60 minutos",
  "contact-lens": "60 minutos",
  "sports-vision": "60 minutos",
};

const locations = {
  centro: {
    name: "Óptica Suárez Centro",
    address: "Paseo de la Estación 12, Jaén (23003-Jaén)",
    email: "centro@opticasuarezjaen.es",
  },
  bulevar: {
    name: "Óptica Suárez Bulevar",
    address: "Calle Canarias 6, Jaén (23009 - Jaén)",
    email: "bulevar@opticasuarezjaen.es",
  },
};

const periods = {
  morning: "Mañana (9:30-13:00)",
  afternoon: "Tarde (17:00-20:00)",
};

export default function Confirmation() {
  const searchParams = useSearch({ from: "/cita/confirmacion" });
  const locationState = useLocation({
    select: (location) => location.state,
  });
  const privacyConsent =
    (
      locationState as unknown as {
        bookingPrivacyConsent?: boolean;
      }
    ).bookingPrivacyConsent === true;
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const appointmentType = searchParams.type || "";
  const location = searchParams.location || "";
  const dateParam = searchParams.date;
  const period = searchParams.period || "";
  const name = searchParams.name || "";
  const age = searchParams.age || "";
  const phone = searchParams.phone || "";
  const email = searchParams.email || "";
  const observations = searchParams.observations || "";

  const selectedDate = dateParam ? new Date(dateParam) : null;

  const formatDate = (date: Date) =>
    date.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const handleConfirmBooking = async () => {
    setIsSubmitting(true);
    setSubmitError(false);
    try {
      const result = await submitBooking({
        data: {
          appointmentType,
          location,
          date: dateParam || "",
          period,
          name,
          age,
          phone,
          email,
          observations,
          privacyConsent,
        },
      });
      if (result.success) {
        setIsSubmitted(true);
      } else {
        setSubmitError(true);
      }
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="mx-auto max-w-md rounded-lg bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-8 w-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
          </div>
          <Text as="h2" className="mb-4 text-gray-900" variant="heading-3">
            ¡Solicitud enviada!
          </Text>
          <Text className="mb-6" colour="light" variant="body-md">
            La fecha y la franja elegidas están sujetas a disponibilidad.
            Contactaremos contigo por teléfono, WhatsApp o email para concretar
            y confirmar la cita exacta.
          </Text>
          <Button href="/" variant="primary">
            Volver al inicio
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              className="flex items-center gap-2 text-blue-600 transition-colors hover:text-blue-800"
              search={{
                type: appointmentType,
                location,
                date: dateParam || "",
                period,
                name,
                age,
                phone,
                email,
                observations,
              }}
              to="/cita/contacto"
            >
              ← Volver
            </Link>
            <div className="text-right">
              <Text as="h1" className="text-gray-900" variant="heading-4">
                Óptica Suárez
              </Text>
              <Text colour="light" variant="body-sm">
                Reservar cita
              </Text>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 py-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <ProgressIndicator currentStep={5} totalSteps={5} />
          <div className="mt-4 text-center">
            <Text as="h2" className="text-gray-900" variant="heading-3">
              Revisar solicitud
            </Text>
            <Text className="mt-2" colour="light" variant="body-md">
              Revisa los detalles antes de enviar tu solicitud
            </Text>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="mx-auto max-w-2xl rounded-lg border bg-white p-6 shadow-sm">
          <h3 className="mb-6 font-semibold text-gray-900 text-lg">
            Resumen de la solicitud
          </h3>

          <div className="space-y-4">
            {/* Service Details */}
            <div className="border-gray-200 border-b pb-4">
              <h4 className="mb-2 font-medium text-gray-900">
                Tipo de servicio
              </h4>
              <p className="text-gray-700">
                {
                  appointmentTypes[
                    appointmentType as keyof typeof appointmentTypes
                  ]
                }
              </p>
              <p className="text-gray-500 text-sm">
                Duración:{" "}
                {
                  appointmentDurations[
                    appointmentType as keyof typeof appointmentDurations
                  ]
                }
              </p>
            </div>

            {/* Location Details */}
            <div className="border-gray-200 border-b pb-4">
              <h4 className="mb-2 font-medium text-gray-900">Centro</h4>
              <p className="text-gray-700">
                {locations[location as keyof typeof locations]?.name ||
                  "No especificado"}
              </p>
              <p className="text-gray-500 text-sm">
                {locations[location as keyof typeof locations]?.address || ""}
              </p>
            </div>

            {/* Date and Time */}
            <div className="border-gray-200 border-b pb-4">
              <h4 className="mb-2 font-medium text-gray-900">
                Fecha y franja preferidas
              </h4>
              {selectedDate && (
                <p className="text-gray-700">{formatDate(selectedDate)}</p>
              )}
              <p className="text-gray-700">
                {periods[period as keyof typeof periods] || period}
              </p>
            </div>

            {/* Contact Details */}
            <div className="border-gray-200 border-b pb-4">
              <h4 className="mb-2 font-medium text-gray-900">
                Datos de contacto
              </h4>
              <p className="text-gray-700">
                {name} ({age} años)
              </p>
              <p className="text-gray-700">{phone}</p>
              {email && <p className="text-gray-700">{email}</p>}
            </div>

            {/* Observations */}
            {observations && (
              <div>
                <h4 className="mb-2 font-medium text-gray-900">
                  Observaciones
                </h4>
                <p className="rounded-lg bg-gray-50 p-3 text-gray-700 text-sm">
                  {observations}
                </p>
              </div>
            )}
          </div>

          {/* Important Information */}
          <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
            <h4 className="mb-2 font-medium text-blue-900">
              Información importante
            </h4>
            <p className="text-blue-800 text-sm">
              La fecha y la franja elegidas están sujetas a disponibilidad y no
              son una cita confirmada. Te contactaremos por teléfono, WhatsApp o
              email para concretar y confirmar la cita exacta.
            </p>
          </div>
          {submitError && (
            <p className="mt-4 text-red-700 text-sm" role="alert">
              No se ha podido enviar la solicitud. Inténtalo de nuevo o contacta
              con la óptica: Centro 953 223 180 o Bulevar 953 093 062.
            </p>
          )}
        </div>

        {!privacyConsent && (
          <p className="mt-4 text-red-700 text-sm" role="alert">
            Para enviar esta solicitud, vuelve a los datos de contacto y marca
            la casilla de privacidad.
          </p>
        )}
        {/* Action Buttons */}
        <div className="mt-8 flex items-center justify-between">
          <Link
            className="inline-flex h-10 items-center justify-center rounded-md bg-blue-100 px-4 py-2 font-medium text-blue-900 text-sm hover:bg-blue-100/80"
            search={{
              type: appointmentType,
              location,
              date: dateParam || "",
              period,
              name,
              age,
              phone,
              email,
              observations,
            }}
            to="/cita/contacto"
          >
            Volver
          </Link>
          <Button
            className={isSubmitting ? "cursor-not-allowed opacity-50" : ""}
            disabled={isSubmitting || !privacyConsent}
            onClick={handleConfirmBooking}
            variant="primary"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    fill="currentColor"
                  />
                </svg>
                Enviando...
              </span>
            ) : (
              "Enviar solicitud"
            )}
          </Button>
        </div>
      </main>
    </div>
  );
}
