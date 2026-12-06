export const invitationUrl = "https://invitations-mu.vercel.app/farhan-fathima";
export const assets = "/invitations/farhan-fathima";
export const nikkahStart = "2026-12-20T11:00:00+05:30";

export const events = [
  {
    name: "Nikkah",
    date: "Sunday, 20 December 2026",
    dateTime: nikkahStart,
    time: "11:00 AM IST",
    venue: "Bride’s Residence",
    address: "Fathima Mahal, Padne",
    map: "https://www.google.com/maps/search/?api=1&query=Fathima%20Mahal%2C%20Padne",
    mapLabel: "Search address on Google Maps",
    calendar: "nikkah.ics",
  },
  {
    name: "Reception",
    date: "Monday, 21 December 2026",
    dateTime: "2026-12-21",
    time: null,
    venue: "Hajmus Auditorium",
    address: "Thaliparamba",
    map: "https://maps.app.goo.gl/x8DjLWghDaLJQGVL8?g_st=iw",
    mapLabel: "Directions on Google Maps",
    calendar: "reception.ics",
  },
] as const;

export const families = [
  {
    role: "The groom",
    name: "Farhan KP",
    parents: "Son of Abdul Khayyoom C and Shahida\u00a0KP",
    address: "Murshida’s Hiltop Road, Thaliparamba",
  },
  {
    role: "The bride",
    name: "Fathima Salam AV",
    parents: "Daughter of Abdul Salam PV and Fousiya\u00a0AV",
  },
] as const;
