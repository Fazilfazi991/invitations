import { interactiveEvents } from "../../interactive-details";
import { invitationUrl } from "../../details";

export const dynamic = "force-static";

export function GET() {
  const reception = interactiveEvents[1];
  const start = new Date(reception.dateTime).toISOString().replace(/[:-]|\.\d{3}/g, "");
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Farhan and Fathima//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:farhan-fathima-reception@invitations-mu.vercel.app",
    "DTSTAMP:20261206T000000Z",
    "SEQUENCE:1",
    "DTSTART:" + start,
    "SUMMARY:Farhan & Fathima - Reception",
    "LOCATION:Hajmus Auditorium\\, Thaliparamba",
    "URL:" + invitationUrl,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  return new Response(calendar, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="farhan-fathima-reception.ics"',
    },
  });
}
