import { Resend } from "resend";

interface BookingDetails {
  appointmentType: string;
  location: string;
  date: string;
  period: string;
  name: string;
  age: string;
  phone: string;
  email: string;
  observations: string;
  privacyConsent: true;
}

// Initialize Resend only if API key is available (avoids build errors)
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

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
    phone: "953 223 180",
  },
  bulevar: {
    name: "Óptica Suárez Bulevar",
    address: "Calle Canarias 6, Jaén (23009 - Jaén)",
    email: "bulevar@opticasuarezjaen.es",
    phone: "953 093 062",
  },
};

const periods = {
  morning: "Mañana (9:30-13:00)",
  afternoon: "Tarde (17:00-20:00)",
};

export async function sendBookingEmails(bookingDetails: BookingDetails) {
  const selectedLocation =
    bookingDetails.location === "centro" ||
    bookingDetails.location === "bulevar"
      ? locations[bookingDetails.location]
      : null;
  if (!(resend && selectedLocation)) {
    return {
      success: false,
      error: "No se ha podido enviar la solicitud. Contacta con la óptica.",
    };
  }

  try {
    const selectedDate = new Date(bookingDetails.date);

    const formatDate = (date: Date) =>
      date.toLocaleDateString("es-ES", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

    // Email content for Óptica Suárez
    const opticaEmailContent = `
Nueva solicitud de cita en Óptica Suárez

Detalles de la solicitud (pendiente de disponibilidad y confirmación):
- Tipo de servicio: ${appointmentTypes[bookingDetails.appointmentType as keyof typeof appointmentTypes]}
- Duración: ${appointmentDurations[bookingDetails.appointmentType as keyof typeof appointmentDurations]}
- Centro: ${selectedLocation.name}
- Dirección: ${selectedLocation.address}
- Fecha preferida: ${formatDate(selectedDate)}
- Franja preferida: ${periods[bookingDetails.period as keyof typeof periods] || bookingDetails.period}

Datos del cliente:
- Nombre: ${bookingDetails.name}
- Edad: ${bookingDetails.age} años
- Teléfono: ${bookingDetails.phone}
- Email: ${bookingDetails.email}
${bookingDetails.observations ? `- Observaciones: ${bookingDetails.observations}` : ""}
- Consentimiento para el tratamiento de datos: aceptado

Solicitud realizada el: ${new Date().toLocaleString("es-ES")}
    `;

    // Email content for the customer
    const customerEmailContent = `
¡Gracias por tu solicitud de cita en Óptica Suárez!

Hola ${bookingDetails.name},

Hemos recibido tu solicitud. La fecha y la franja elegidas están sujetas a disponibilidad y no son una cita confirmada. Te contactaremos por teléfono, WhatsApp o email para concretar y confirmar la cita exacta.

Detalles de tu solicitud:
- Tipo de servicio: ${appointmentTypes[bookingDetails.appointmentType as keyof typeof appointmentTypes]}
- Centro: ${selectedLocation.name}
- Dirección: ${selectedLocation.address}
- Fecha preferida: ${formatDate(selectedDate)}
- Franja preferida: ${periods[bookingDetails.period as keyof typeof periods] || bookingDetails.period}

Si tienes alguna pregunta, no dudes en contactarnos:
- Teléfono: ${selectedLocation.phone}
- Email: ${selectedLocation.email}

Óptica Suárez
    `;

    // Send email to Óptica Suárez
    const opticaEmailPayload = {
      from: "Óptica Suárez <no-reply@opticasuarezjaen.es>",
      to: [selectedLocation.email],
      subject: "Nueva solicitud de cita - Óptica Suárez",
      text: opticaEmailContent.trim(),
    };

    const result = await resend.emails.send(opticaEmailPayload);
    if (result.error || !result.data) {
      return {
        success: false,
        error: "No se ha podido enviar la solicitud. Contacta con la óptica.",
      };
    }

    if (bookingDetails.email) {
      try {
        await resend.emails.send({
          from: "Óptica Suárez <no-reply@opticasuarezjaen.es>",
          to: [bookingDetails.email],
          subject: "Solicitud de cita recibida - Óptica Suárez",
          text: customerEmailContent.trim(),
        });
      } catch {
        // The shop has already received the request; avoid duplicate retries.
      }
    }

    return { success: true };
  } catch {
    return {
      success: false,
      error: "No se ha podido enviar la solicitud. Contacta con la óptica.",
    };
  }
}
