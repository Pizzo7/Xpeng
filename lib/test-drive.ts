/** Shared by the booking form and the emails. */

/** The team confirms the exact time, so visitors only choose the part of the day. */
export const times = ["Morning", "Afternoon", "Any time"] as const;

/** 2027-01-15 as "Friday, 15 January 2027" */
export function longDate(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
