import { z } from "zod";

export const contactSubjects = [
  "General Enquiry",
  "Membership",
  "Scholarship Guidance",
  "Events and Activities",
  "Collaboration",
  "Other",
] as const;

export const subjectFromParam = (p?: string): (typeof contactSubjects)[number] | undefined => {
  const map: Record<string, (typeof contactSubjects)[number]> = {
    general: "General Enquiry",
    membership: "Membership",
    scholarship: "Scholarship Guidance",
    events: "Events and Activities",
    collaboration: "Collaboration",
    other: "Other",
  };
  return p ? map[p.toLowerCase()] : undefined;
};

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  subject: z.enum(contactSubjects, { error: "Please choose a subject." }),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(4000, "Message is too long (max 4000 characters)."),
  /** Honeypot — must stay empty. */
  website: z.string().max(500).optional(),
  /** Epoch ms when the form was rendered (time-trap). */
  startedAt: z.number().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
