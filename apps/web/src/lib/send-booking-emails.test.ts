import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mockSend } = vi.hoisted(() => ({ mockSend: vi.fn() }));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: mockSend };
  },
}));

describe("sendBookingEmails", () => {
  const booking = {
    appointmentType: "refraction-exam",
    location: "centro",
    date: "2026-04-01T10:00:00.000Z",
    period: "morning",
    name: "Juan García",
    age: "35",
    phone: "612345678",
    email: "juan@example.com",
    observations: "Primera visita",
    privacyConsent: true as const,
  };

  beforeEach(() => {
    vi.resetModules();
    mockSend.mockReset();
    mockSend.mockResolvedValue({ data: { id: "mock-id" }, error: null });
    vi.stubEnv("RESEND_API_KEY", "re_test_123");
  });

  afterEach(() => vi.unstubAllEnvs());

  it.each([
    ["centro", "centro@opticasuarezjaen.es"],
    ["bulevar", "bulevar@opticasuarezjaen.es"],
  ])(
    "sends the request to %s and a receipt to the customer",
    async (location, recipient) => {
      const { sendBookingEmails } = await import(
        "../actions/send-booking-emails"
      );
      const result = await sendBookingEmails({ ...booking, location });

      expect(result.success).toBe(true);
      expect(mockSend).toHaveBeenCalledTimes(2);
      expect(mockSend).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({
          to: [recipient],
          subject: "Nueva solicitud de cita - Óptica Suárez",
          text: expect.stringContaining(
            "pendiente de disponibilidad y confirmación"
          ),
        })
      );
      expect(mockSend).toHaveBeenNthCalledWith(
        2,
        expect.objectContaining({
          to: [booking.email],
          text: expect.stringContaining("no son una cita confirmada"),
        })
      );
      expect(mockSend.mock.calls[0][0].text).toContain(booking.phone);
      expect(mockSend.mock.calls[0][0].text).toContain(booking.observations);
      expect(mockSend.mock.calls[0][0].text).toContain(
        "Consentimiento para el tratamiento de datos: aceptado"
      );
    }
  );

  it("fails without a configured API key", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const { sendBookingEmails } = await import(
      "../actions/send-booking-emails"
    );
    expect((await sendBookingEmails(booking)).success).toBe(false);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("rejects an unknown location", async () => {
    const { sendBookingEmails } = await import(
      "../actions/send-booking-emails"
    );
    expect(
      (await sendBookingEmails({ ...booking, location: "unknown" })).success
    ).toBe(false);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it.each(["response", "exception"])(
    "fails when the shop notification returns an %s error",
    async (failure) => {
      if (failure === "response") {
        mockSend.mockResolvedValueOnce({
          data: null,
          error: { message: "Failed" },
        });
      } else {
        mockSend.mockRejectedValueOnce(new Error("Failed"));
      }
      const { sendBookingEmails } = await import(
        "../actions/send-booking-emails"
      );
      expect((await sendBookingEmails(booking)).success).toBe(false);
      expect(mockSend).toHaveBeenCalledTimes(1);
    }
  );

  it("does not ask for a retry if the customer receipt fails after delivery", async () => {
    mockSend.mockResolvedValueOnce({ data: { id: "shop-id" }, error: null });
    mockSend.mockRejectedValueOnce(new Error("Receipt failed"));
    const { sendBookingEmails } = await import(
      "../actions/send-booking-emails"
    );
    expect((await sendBookingEmails(booking)).success).toBe(true);
    expect(mockSend).toHaveBeenCalledTimes(2);
  });

  it("sends only the shop notification when no customer email is supplied", async () => {
    const { sendBookingEmails } = await import(
      "../actions/send-booking-emails"
    );
    expect((await sendBookingEmails({ ...booking, email: "" })).success).toBe(
      true
    );
    expect(mockSend).toHaveBeenCalledTimes(1);
  });
});
