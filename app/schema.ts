import { z } from "zod";
import { services } from "./data";
const required = z
  .string()
  .trim()
  .min(2, "Please enter at least two characters.")
  .max(120);
export const schema = z.object({
  name: required,
  company: required,
  email: z.string().email("Enter a valid work email.").max(254),
  phone: z.string().regex(/^([+0-9 ()-]{6,30})?$/, "Check your phone number."),
  service: z
    .string()
    .refine((x) => services.some((s) => s.name === x), "Choose a service."),
  requirements: z
    .string()
    .trim()
    .min(10, "Please describe your project in at least 10 characters.")
    .max(3000),
  privacy: z
    .boolean()
    .refine(Boolean, "Please acknowledge the privacy policy."),
  website: z.literal(""),
});
export type Fields = z.infer<typeof schema>;
