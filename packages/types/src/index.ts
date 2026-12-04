/** Shared domain vocabulary used by the database, validation, and web layers. */

export * from "./pages";

export const CONTENT_STATUSES = ["draft", "published", "archived"] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];

export const EVENT_STATUSES = ["scheduled", "registration_open", "registration_closed", "sold_out", "completed", "cancelled"] as const;
export type EventStatus = (typeof EVENT_STATUSES)[number];

/** Whether event facts are verified from official BLSA sources or are demonstration content. */
export const VERIFICATION_LEVELS = ["verified", "demonstration"] as const;
export type VerificationLevel = (typeof VERIFICATION_LEVELS)[number];

export const REGISTRATION_STATUSES = ["pending", "confirmed", "waitlisted", "cancelled"] as const;
export type RegistrationStatus = (typeof REGISTRATION_STATUSES)[number];

export const DONATION_FREQUENCIES = ["one_time", "monthly", "annual"] as const;
export type DonationFrequency = (typeof DONATION_FREQUENCIES)[number];

export const DONATION_STATUSES = ["simulated", "pending", "succeeded", "failed", "refunded"] as const;
export type DonationStatus = (typeof DONATION_STATUSES)[number];

export const ADMIN_ROLES = ["owner", "editor", "viewer"] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

export const MEDIA_KINDS = ["image", "document", "video"] as const;
export type MediaKind = (typeof MEDIA_KINDS)[number];

export const TESTIMONIAL_AUDIENCES = ["current_student", "recent_alumni", "alumni", "faculty", "family"] as const;
export type TestimonialAudience = (typeof TESTIMONIAL_AUDIENCES)[number];

/* -------------------------------------------------------------------------- */
/* Editorial content blocks                                                    */
/* -------------------------------------------------------------------------- */

/** A reference to a media asset by slug (resolved against media_assets). */
export type MediaRef = { media: string; caption?: string };

export type ArticleBlock =
  | { type: "paragraph"; text: string; dropCap?: boolean }
  | { type: "heading"; text: string }
  | { type: "pullquote"; text: string; attribution?: string }
  | { type: "image"; media: string; caption?: string; layout?: "inline" | "wide" | "full" | "portrait" }
  | { type: "gallery"; items: MediaRef[]; caption?: string }
  | { type: "qa"; question: string; answer: string[] }
  | { type: "list"; title: string; intro?: string; items: { term: string; detail: string }[]; style?: "numbered" | "terms" }
  | { type: "timeline"; title: string; items: { period: string; label: string }[] }
  | { type: "sidebar"; title: string; body: string[] }
  | { type: "revisions"; title: string; items: { topic: string; before: string; now: string }[] }
  | { type: "profiles"; items: { name: string; media?: string; location?: string; quote: string }[] }
  | { type: "stats"; title: string; items: { label: string; value: string }[] }
  | { type: "divider" };

export type SiteLink = { label: string; href: string; external?: boolean };

/** Redirect to Stripe Checkout when a gift or ticket order requires payment. */
export type PaymentCheckoutRedirect = { checkoutUrl: string; reference: string };

export type DonationReceipt = {
  reference: string;
  amountCents: number;
  frequency: DonationFrequency;
  designation: string;
  donorName: string;
  email: string;
  createdAt: string;
};

export type RegistrationReceipt = {
  reference: string;
  eventSlug: string;
  eventTitle: string;
  totalCents: number;
  attendeeCount: number;
  status: RegistrationStatus;
};

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string[] | undefined> };
