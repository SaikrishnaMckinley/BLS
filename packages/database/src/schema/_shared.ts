import {
  ADMIN_ROLES,
  CONTENT_STATUSES,
  DONATION_FREQUENCIES,
  DONATION_STATUSES,
  EVENT_STATUSES,
  MEDIA_KINDS,
  REGISTRATION_STATUSES,
  TESTIMONIAL_AUDIENCES,
  VERIFICATION_LEVELS,
} from "@blsa/types";
import { pgEnum, timestamp, uuid } from "drizzle-orm/pg-core";

export const contentStatus = pgEnum("content_status", CONTENT_STATUSES);
export const eventStatus = pgEnum("event_status", EVENT_STATUSES);
export const verificationLevel = pgEnum("verification_level", VERIFICATION_LEVELS);
export const registrationStatus = pgEnum("registration_status", REGISTRATION_STATUSES);
export const donationFrequency = pgEnum("donation_frequency", DONATION_FREQUENCIES);
export const donationStatus = pgEnum("donation_status", DONATION_STATUSES);
export const adminRole = pgEnum("admin_role", ADMIN_ROLES);
export const mediaKind = pgEnum("media_kind", MEDIA_KINDS);
export const testimonialAudience = pgEnum("testimonial_audience", TESTIMONIAL_AUDIENCES);

export const id = () => uuid().primaryKey().defaultRandom();

export const timestamps = {
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export const softDelete = {
  deletedAt: timestamp({ withTimezone: true }),
};
