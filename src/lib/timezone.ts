import { format, formatInTimeZone } from "date-fns-tz";
import type { Timezone } from "@/types";

export function formatTimestamp(
  utcTimestamp: string,
  timezone: Timezone
): string {
  const date = new Date(utcTimestamp);

  if (timezone === "UTC") {
    return format(date, "yyyy-MM-dd HH:mm 'UTC'", { timeZone: "UTC" });
  }

  if (timezone === "Local") {
    return format(date, "yyyy-MM-dd HH:mm") + " Local";
  }

  // IANA timezone
  const formatted = formatInTimeZone(date, timezone, "yyyy-MM-dd HH:mm zzz");
  return formatted;
}

export function formatDateAndTime(
  utcTimestamp: string,
  timezone: Timezone
): { date: string; time: string } {
  const dateObj = new Date(utcTimestamp);

  if (timezone === "UTC") {
    const dateStr = formatInTimeZone(dateObj, "UTC", "dd/MM/yyyy");
    const timeStr = formatInTimeZone(dateObj, "UTC", "HH:mm 'UTC'");
    return { date: dateStr, time: timeStr };
  }

  if (timezone === "Local") {
    const dateStr = format(dateObj, "dd/MM/yyyy");
    const timeStr = format(dateObj, "HH:mm") + " Local";
    return { date: dateStr, time: timeStr };
  }

  // IANA timezone
  const dateStr = formatInTimeZone(dateObj, timezone, "dd/MM/yyyy");
  const timeStr = formatInTimeZone(dateObj, timezone, "HH:mm zzz");
  return { date: dateStr, time: timeStr };
}
