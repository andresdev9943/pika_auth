import { z } from "zod";

export const emailSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});

export const phoneSchema = z.object({
  phone: z
    .string()
    .min(1, "Phone number is required")
    .refine(
      (value) => {
        // Basic international phone number validation
        // Should start with + and contain only digits and spaces
        return /^\+[1-9]\d{1,14}$/.test(value.replace(/\s/g, ""));
      },
      {
        message: "Please enter a valid phone number",
      }
    ),
});

export const codeVerificationSchema = z.object({
  code: z
    .string()
    .length(6, "Verification code must be 6 digits")
    .regex(/^\d+$/, "Code must contain only numbers"),
});

export type EmailFormData = z.infer<typeof emailSchema>;
export type PhoneFormData = z.infer<typeof phoneSchema>;
export type CodeVerificationData = z.infer<typeof codeVerificationSchema>;
