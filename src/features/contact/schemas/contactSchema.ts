import { z } from "zod";
import { BUDGET_RANGES, TIMELINE_OPTIONS } from "@/lib/constants";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  projectType: z
    .string()
    .trim()
    .min(2, "Please pick the closest option.")
    .max(120),
  budget: z.enum(BUDGET_RANGES).optional().default("Not sure yet"),
  timeline: z.enum(TIMELINE_OPTIONS).optional().default("Flexible / Exploring"),
  description: z
    .string()
    .trim()
    .min(10, "Please add a quick sentence or two about your project (10+ characters).")
    .max(3000, "Please keep the summary under 3,000 characters."),
  // Invisible honeypot field for spam protection
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type ContactFormInput = z.input<typeof contactSchema>;
