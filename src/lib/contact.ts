import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[+\d\s()-]*$/, "Use digits, spaces and + only")
    .optional()
    .or(z.literal("")),
  business: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.enum(["support", "orders", "email", "not-sure"]),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(1500, "Keep it under 1500 characters"),
});
export type ContactInput = z.infer<typeof contactSchema>;
