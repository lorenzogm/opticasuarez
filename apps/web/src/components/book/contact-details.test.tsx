import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContactDetails from "./contact-details";

const mocks = vi.hoisted(() => ({
  navigate: vi.fn(),
}));

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
  useNavigate: () => mocks.navigate,
  useSearch: () => ({
    type: "refraction-exam",
    location: "centro",
    date: "2026-04-01T10:00:00.000Z",
    period: "morning",
    name: "Juan García",
    age: "35",
    phone: "612345678",
    email: "juan@example.com",
    observations: "",
  }),
}));

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe("appointment contact details", () => {
  it("requires unchecked privacy consent and passes it in navigation state, not the URL", () => {
    render(<ContactDetails />);

    const consent = screen.getByRole("checkbox", {
      name: /he leído la información y consiento/i,
    });
    const continueButton = screen.getByRole("button", { name: "Continuar" });

    expect(consent.hasAttribute("required")).toBe(true);
    expect(continueButton).toBeDisabled();
    expect(mocks.navigate).not.toHaveBeenCalled();

    fireEvent.click(consent);
    expect(continueButton).toBeEnabled();
    fireEvent.click(continueButton);

    const navigation = mocks.navigate.mock.calls[0][0];
    expect(navigation).toEqual(
      expect.objectContaining({
        to: "/cita/confirmacion",
        state: expect.any(Function),
        search: expect.objectContaining({
          name: "Juan García",
          age: "35",
          phone: "612345678",
        }),
      })
    );
    expect(navigation.state({})).toEqual({ bookingPrivacyConsent: true });
  });
});
