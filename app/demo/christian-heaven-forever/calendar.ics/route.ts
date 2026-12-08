const event = (id: string, starts: string, title: string, location: string) => [
  "BEGIN:VEVENT",
  `UID:20270228-heaven-${id}@occazn.com`,
  "DTSTAMP:20261208T000000Z",
  `DTSTART:${starts}`,
  `SUMMARY:${title}`,
  `LOCATION:${location}`,
  "DESCRIPTION:Fictional wedding details for an Occazn demonstration.",
  "END:VEVENT",
];

export function GET() {
  const content = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Occazn//Heaven and Forever//EN",
    "CALSCALE:GREGORIAN",
    ...event("ceremony", "20270228T053000Z", "Joel and Anna's wedding ceremony", "St. Raphael's Chapel\\, Rosebrook\\, Kottayam"),
    ...event("reception", "20270228T070000Z", "Joel and Anna's reception", "The Ivory Grove Hall\\, Kottayam"),
    "END:VCALENDAR", "",
  ].join("\r\n");

  return new Response(content, { headers: {
    "Content-Type": "text/calendar; charset=utf-8",
    "Content-Disposition": 'attachment; filename="joel-and-anna-heaven-and-forever.ics"',
  } });
}
