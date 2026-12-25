import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { submitBooking } from "~/actions/submit-booking";
import Confirmation from "./confirmation";

vi.mock("@tanstack/react-router", () => ({
  useLocation: ({ select }: { select: (location: unknown) => unknown }) =>
    select({ state: { bookingPrivacyConsent: true } }),
  useSearch: () => ({
    type: "refraction-exam",
    location: "centro",
    date: "2026-04-01T10:00:00.000Z",
    period: "morning",
    name: "Juan",
    age: "35",
    phone: "612345678",
    email: "juan@example.com",
    observations: "",
  }),
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
}));

vi.mock("~/actions/submit-booking", () => ({ submitBooking: vi.fn() }));

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe("appointment request confirmation", () => {
  it("explains that the selected date and period are not confirmed", () => {
    render(<Confirmation />);
    expect(screen.getByText(/no son una cita confirmada/)).toBeVisible();
  });

  it("shows a request receipt after the shop has been notified", async () => {
    vi.mocked(submitBooking).mockResolvedValue({ success: true });
    render(<Confirmation />);
    fireEvent.click(screen.getByRole("button", { name: "Enviar solicitud" }));
    expect(await screen.findByText("¡Solicitud enviada!")).toBeVisible();
    expect(screen.getByText(/confirmar la cita exacta/)).toBeVisible();
  });

  it.each(["response", "exception"])(
    "shows an actionable error when sending fails with an %s",
    async (failure) => {
      if (failure === "response") {
        vi.mocked(submitBooking).mockResolvedValue({ success: false });
      } else {
        vi.mocked(submitBooking).mockRejectedValue(new Error("Failed"));
      }
      render(<Confirmation />);
      fireEvent.click(screen.getByRole("button", { name: "Enviar solicitud" }));
      expect(await screen.findByRole("alert")).toHaveTextContent(
        "No se ha podido enviar la solicitud"
      );
      expect(
        screen.getByRole("button", { name: "Enviar solicitud" })
      ).toBeEnabled();
    }
  );
});
