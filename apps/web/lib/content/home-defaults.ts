import type { HomeContent } from "@blsa/types";

/** Used when cached or legacy `pages.sections` rows omit `mission`. */
export const HOME_MISSION_DEFAULT: HomeContent["mission"] = {
  title: "BLS Mission",
  statement:
    "Boston Latin School seeks to ground its students in a contemporary classical education as preparation for successful college studies, responsible and engaged citizenship, and a rewarding life.",
  media: "bls-fenway-building",
};