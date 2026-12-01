import type { NewTrip } from "../api/trips";

// Pendo Track Events. The Pendo agent attaches the visitor and account to every
// event, so the properties here never carry user or account ids.
type TrackProperties = Record<string, string | number | boolean | string[]>;

declare global {
  interface Window {
    pendo?: { track: (event: string, properties?: TrackProperties) => void };
  }
}

/** Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded. */
export function trackEvent(name: string, properties: TrackProperties): void {
  try {
    window.pendo?.track(name, properties);
  } catch {
    // Tracking must never break the app.
  }
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Days since the epoch for a "YYYY-MM-DD" date, in UTC so DST shifts don't matter. */
function toDayNumber(isoDate: string): number {
  const [year, month, day] = isoDate.split("-").map(Number);
  return Math.round(Date.UTC(year, month - 1, day) / DAY_MS);
}

function todayDayNumber(): number {
  const now = new Date();
  return Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS);
}

/** Trip properties shared by the trip Track Events. The destination text isn't sent. */
export function tripTrackProperties(trip: NewTrip) {
  return {
    travelers: trip.travelers,
    // Calendar days the trip covers, counting both the start and end dates.
    tripLengthDays: toDayNumber(trip.endDate) - toDayNumber(trip.startDate) + 1,
    // Days from today to the start date. Negative when the trip already started.
    daysUntilStart: toDayNumber(trip.startDate) - todayDayNumber(),
  };
}
