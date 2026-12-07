export const invitationUrl = "https://occazn.com/creations/signature";
export const assets = "/studio/signature";
export const couple = "Amina & Zayd";
export const weddingDate = "19 June 2027";
export const weddingStart = "2027-06-19T13:30:00+01:00";

export const events = [
  {
    name: "Nikkah",
    date: "Saturday, " + weddingDate,
    dateTime: weddingStart,
    time: "1:30 PM BST",
    venue: "The Juniper Glasshouse",
    setting: "Garden ceremony · Brighton",
    calendar: "nikkah.ics",
  },
  {
    name: "Reception",
    date: "Sunday, 20 June 2027",
    dateTime: "2027-06-20T18:30:00+01:00",
    time: "6:30 PM BST",
    venue: "The Wren Pavilion",
    setting: "Dinner and celebration · Brighton",
    calendar: "reception.ics",
  },
] as const;

export const families = [
  { role: "The bride", name: "Amina Rahman", parents: "Daughter of Nadia and Omar Rahman" },
  { role: "The groom", name: "Zayd Idris", parents: "Son of Leila and Kareem Idris" },
] as const;
