import type { EventStatus } from "@blsa/types";
import { Badge } from "@blsa/ui";

const labels: Record<EventStatus, string> = {
  scheduled: "Scheduled",
  registration_open: "Registration open",
  registration_closed: "Registration closed",
  sold_out: "Sold out",
  completed: "Completed",
  cancelled: "Cancelled",
};

const tones: Record<EventStatus, "lavender" | "success" | "stone" | "danger" | "gold"> = {
  scheduled: "lavender",
  registration_open: "success",
  registration_closed: "stone",
  sold_out: "gold",
  completed: "stone",
  cancelled: "danger",
};

export function EventStatusBadge({ status }: { status: EventStatus }) {
  return <Badge tone={tones[status]}>{labels[status]}</Badge>;
}