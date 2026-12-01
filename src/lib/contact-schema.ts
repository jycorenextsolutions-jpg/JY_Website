import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please enter your full name (at least 2 characters)." })
    .max(100, { error: "Name must be 100 characters or fewer." }),
  email: z
    .string()
    .trim()
    .min(1, { error: "Email address is required." })
    .max(254, { error: "Email address is too long." })
    .pipe(z.email({ error: "Please enter a valid email address." })),
  subject: z
    .string()
    .trim()
    .min(3, { error: "Subject must be at least 3 characters." })
    .max(150, { error: "Subject must be 150 characters or fewer." }),
  message: z
    .string()
    .trim()
    .min(10, { error: "Message must be at least 10 characters." })
    .max(5000, { error: "Message must be 5000 characters or fewer." }),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export const contactFields = Object.keys(contactSchema.shape) as ContactField[];

/** Name of the hidden honeypot input. Real visitors never fill it. */
export const HONEYPOT_FIELD = "company_website";

/** Validate a single field; returns the first error message or undefined. */
export function validateField(field: ContactField, value: string): string | undefined {
  const result = contactSchema.shape[field].safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}
