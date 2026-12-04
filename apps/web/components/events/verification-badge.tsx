import type { VerificationLevel } from "@blsa/types";
import { Badge } from "@blsa/ui";
import { BadgeCheck } from "lucide-react";

export function VerificationBadge({ verification }: { verification: VerificationLevel }) {
  if (verification !== "verified") return null;

  return (
    <Badge tone="success" className="gap-1.5">
      <BadgeCheck aria-hidden />
      Verified listing
    </Badge>
  );
}