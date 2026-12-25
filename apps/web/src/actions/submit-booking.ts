import { createServerFn } from "@tanstack/react-start";
import {
  type BookingInput,
  validateBookingInput,
} from "~/lib/booking-validation";
import { sendBookingEmails } from "./send-booking-emails";

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((data: BookingInput) => validateBookingInput(data))
  .handler(async ({ data }) => sendBookingEmails(data));
