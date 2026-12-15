// Firestore gives us a Timestamp object; .toDate() converts it to a normal Date.
export const toDate = (ts) => (ts?.toDate ? ts.toDate() : null);

export function formatDate(ts) {
  const d = toDate(ts);
  return d ? d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "Just now";
}

export function formatToday() {
  return new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

// "3 hours ago", "yesterday" ...
export function timeAgo(ts) {
  const d = toDate(ts);
  if (!d) return "just now";
  const seconds = Math.round((d.getTime() - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  const steps = [["year", 31536000], ["month", 2592000], ["day", 86400], ["hour", 3600], ["minute", 60]];
  for (const [unit, size] of steps) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return "just now";
}
