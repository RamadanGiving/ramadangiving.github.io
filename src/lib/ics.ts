import type { UpcomingEvent } from "@/content/site";

const pad = (n: number) => String(n).padStart(2, "0");

/** Local Toronto time, written as a floating date-time with a TZID. */
function stamp(iso: string) {
  const [d, t = "00:00:00"] = iso.split("T");
  return `${d.replace(/-/g, "")}T${t.replace(/:/g, "").slice(0, 6)}`;
}

function escape(s: string) {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

export function icsFor(e: UpcomingEvent) {
  const now = new Date();
  const dtstamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}00Z`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ramadan Giving//Events//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${e.id}@ramadangiving.ca`,
    `DTSTAMP:${dtstamp}`,
  ];
  if (e.allDay) {
    const day = e.start.slice(0, 10).replace(/-/g, "");
    lines.push(`DTSTART;VALUE=DATE:${day}`);
  } else {
    lines.push(`DTSTART;TZID=America/Toronto:${stamp(e.start)}`);
    if (e.end) lines.push(`DTEND;TZID=America/Toronto:${stamp(e.end)}`);
  }
  lines.push(
    `SUMMARY:${escape(`${e.title} · Ramadan Giving`)}`,
    `LOCATION:${escape(e.place)}`,
    `DESCRIPTION:${escape(`${e.summary}${e.cta ? `\n${e.cta.label}: ${e.cta.href}` : ""}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  );
  return lines.join("\r\n");
}

export function downloadIcs(e: UpcomingEvent) {
  const blob = new Blob([icsFor(e)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.id}.ics`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function googleCalendarUrl(e: UpcomingEvent) {
  const fmt = (iso: string) => stamp(iso);
  const dates = e.allDay
    ? `${e.start.slice(0, 10).replace(/-/g, "")}/${e.start.slice(0, 10).replace(/-/g, "")}`
    : `${fmt(e.start)}/${fmt(e.end ?? e.start)}`;
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `${e.title} · Ramadan Giving`,
    dates,
    ctz: "America/Toronto",
    details: e.summary,
    location: e.place,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}
