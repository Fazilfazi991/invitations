import { assets, events } from "./details";

// The hour is local to Thaliparamba. Both the web schedule and calendar use it.
const reception: { date: string; hourIST: 18 | 19 } = { date: "2026-12-21", hourIST: 18 };

const [nikkah, previousReception] = events;

export const interactiveEvents = [
  { ...nikkah, calendarPath: assets + "/" + nikkah.calendar },
  {
    ...previousReception,
    dateTime: `${reception.date}T${reception.hourIST}:00:00+05:30`,
    time: `${reception.hourIST - 12}:00 PM IST`,
    mapLabel: "Directions on Google Maps",
    calendarPath: "/farhan-fathima/calendar/reception.ics",
  },
] as const;
