import { z } from "zod";

export const quoteFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(
      /^[\d\s()+-]{10,20}$/,
      "Please enter a valid phone number"
    ),
  address: z
    .string()
    .min(5, "Please enter your street address")
    .max(200),
  city: z.enum(
    [
      "Gilbert",
      "Chandler",
      "Mesa",
      "Fountain Hills",
      "Scottsdale",
      "Other",
    ],
    { error: "Please select your city" }
  ),
  propertyType: z.enum(
    [
      "Residential Home",
      "Vacant Lot",
      "HOA Common Area",
      "Apartment Complex",
      "Commercial",
      "Storage Yard",
      "Other",
    ],
    { error: "Please select a property type" }
  ),
  serviceNeeded: z.enum(
    ["Weed Removal", "Weed Prevention", "Both", "Not Sure"],
    { error: "Please select a service" }
  ),
  turnstileToken: z.string().max(2048).optional().or(z.literal("")),
  message: z.string().max(1000).optional().or(z.literal("")),
  honeypot: z.string().max(0).optional().or(z.literal("")),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
