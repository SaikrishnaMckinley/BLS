import { donation } from "@blsa/config";
import { CONTENT_STATUSES, DONATION_FREQUENCIES, EVENT_STATUSES, VERIFICATION_LEVELS } from "@blsa/types";
import { z } from "zod";

const trimmed = (max: number) => z.string().trim().max(max);
const requiredText = (label: string, max = 120) => trimmed(max).min(1, `${label} is required`);
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address"));
const optionalText = (max: number) =>
  trimmed(max)
    .optional()
    .transform((v) => (v ? v : undefined));

/** Class year such as 1983 — accepts blank. */
const classYear = z
  .union([z.literal(""), z.coerce.number().int().min(1930).max(2035)])
  .optional()
  .transform((v) => (v === "" || v === undefined ? undefined : v));

const slug = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens");

/* -------------------------------------------------------------------------- */
/* Giving                                                                      */
/* -------------------------------------------------------------------------- */

export const donationSchema = z
  .object({
    amount: z.coerce
      .number({ error: "Choose or enter an amount" })
      .min(donation.minimum, `The minimum gift is $${donation.minimum}`)
      .max(donation.maximum, "For gifts of this size, please contact our development team"),
    frequency: z.enum(DONATION_FREQUENCIES),
    designation: requiredText("Designation", 80),
    firstName: requiredText("First name", 80),
    lastName: requiredText("Last name", 80),
    email,
    classYear,
    affiliation: z.enum(["alumni", "parent", "faculty", "friend", "student"]),
    isTribute: z.boolean().default(false),
    tributeType: z.enum(["honor", "memory"]).optional(),
    tributeName: optionalText(120),
    message: optionalText(500),
    anonymous: z.boolean().default(false),
  })
  .superRefine((val, ctx) => {
    if (val.isTribute && !val.tributeName) {
      ctx.addIssue({ code: "custom", path: ["tributeName"], message: "Who is this gift honoring?" });
    }
  });
export type DonationInput = z.input<typeof donationSchema>;
export type DonationData = z.output<typeof donationSchema>;

/* -------------------------------------------------------------------------- */
/* Events                                                                      */
/* -------------------------------------------------------------------------- */

export const attendeeSchema = z.object({
  firstName: requiredText("First name", 80),
  lastName: requiredText("Last name", 80),
  classYear,
  dietary: optionalText(200),
});

export const registrationSchema = z.object({
  eventSlug: slug,
  tickets: z
    .array(z.object({ ticketId: z.uuid(), quantity: z.coerce.number().int().min(0).max(10) }))
    .refine((t) => t.some((x) => x.quantity > 0), "Select at least one ticket"),
  purchaser: z.object({
    firstName: requiredText("First name", 80),
    lastName: requiredText("Last name", 80),
    email,
    phone: optionalText(30),
    classYear,
  }),
  attendees: z.array(attendeeSchema).min(1).max(20),
  notes: optionalText(500),
});
export type RegistrationInput = z.input<typeof registrationSchema>;
export type RegistrationData = z.output<typeof registrationSchema>;

/* -------------------------------------------------------------------------- */
/* Contact / newsletter                                                        */
/* -------------------------------------------------------------------------- */

export const contactSchema = z.object({
  name: requiredText("Name", 120),
  email,
  classYear,
  topic: z.enum(["general", "giving", "events", "alumni_update", "bulletin", "store"]),
  message: requiredText("Message", 2000).min(10, "Please share a little more detail"),
});
export type ContactInput = z.input<typeof contactSchema>;

export const newsletterSchema = z.object({ email });

/* -------------------------------------------------------------------------- */
/* Admin                                                                       */
/* -------------------------------------------------------------------------- */

export const adminLoginSchema = z.object({
  email,
  password: z.string().min(8, "Password must be at least 8 characters").max(200),
});

const dateTimeLocal = z
  .string()
  .min(1, "Required")
  .refine((v) => !Number.isNaN(Date.parse(v)), "Enter a valid date and time");

export const adminEventSchema = z.object({
  title: requiredText("Title", 160),
  slug,
  summary: requiredText("Summary", 300),
  description: requiredText("Description", 5000),
  categoryId: z.uuid("Choose a category"),
  venueId: z.uuid().optional().or(z.literal("").transform(() => undefined)),
  startsAt: dateTimeLocal,
  endsAt: dateTimeLocal.optional().or(z.literal("").transform(() => undefined)),
  timezone: requiredText("Timezone", 60),
  status: z.enum(EVENT_STATUSES),
  verification: z.enum(VERIFICATION_LEVELS),
  capacity: z.coerce.number().int().min(0).max(100000).optional(),
  coverMediaSlug: optionalText(160),
  externalRegistrationUrl: z.url().optional().or(z.literal("").transform(() => undefined)),
  isFeatured: z.boolean().default(false),
});

export const adminStorySchema = z.object({
  title: requiredText("Title", 200),
  slug,
  dek: requiredText("Summary", 400),
  categoryId: z.uuid("Choose a category"),
  body: requiredText("Body", 20000),
  coverMediaSlug: optionalText(160),
  status: z.enum(CONTENT_STATUSES),
  isFeatured: z.boolean().default(false),
});

export const adminArticleSchema = z.object({
  title: requiredText("Title", 200),
  dek: requiredText("Dek", 600),
  kicker: optionalText(80),
  byline: optionalText(160),
  status: z.enum(CONTENT_STATUSES),
  isFeature: z.boolean().default(false),
  pageStart: z.coerce.number().int().min(0).max(200).optional(),
});

export const adminMediaSchema = z.object({
  alt: requiredText("Alt text", 300),
  caption: optionalText(500),
  credit: optionalText(200),
  category: requiredText("Category", 40),
});

export const ticketSchema = z.object({
  name: requiredText("Ticket name", 80),
  priceCents: z.coerce.number().int().min(0).max(10_000_000),
  quantity: z.coerce.number().int().min(0).max(100000).optional(),
});

export { z };
