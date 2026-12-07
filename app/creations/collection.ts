export type DemoOpening = "doors" | "envelope" | "curtain" | "folio" | "shutter" | "bloom";

type Creation = {
  slug: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  opening: DemoOpening;
  ink: string;
  paper: string;
  accent: string;
  firstName: string;
  secondName: string;
  date: string;
  dateLabel: string;
  location: string;
  setting: string;
  ceremony: string;
  reception: string;
  note: string;
};

export const creations = [
  {
    slug: "royal-wedding",
    title: "Royal wedding",
    description: "Ornate doors part to reveal a celebration framed in antique gold and plum.",
    image: "/studio/creations/royal-wedding.webp",
    alt: "A gold arch motif on plum wedding stationery among dark roses",
    opening: "doors",
    ink: "#382b3d",
    paper: "#f6ecda",
    accent: "#8b693b",
    firstName: "Amara",
    secondName: "Ishaan",
    date: "2028-12-02T16:00:00+05:30",
    dateLabel: "Saturday, 2 December 2028",
    location: "The Amber Court",
    setting: "A garden celebration",
    ceremony: "4:00 pm · The garden steps",
    reception: "6:30 pm · The lantern court",
    note: "An evening of music, candlelight and a long table set for the people we love.",
  },
  {
    slug: "floral-elegance",
    title: "Floral elegance",
    description: "A petal-soft envelope and a letter surrounded by blush garden blooms.",
    image: "/studio/creations/floral-elegance.webp",
    alt: "Soft blush roses spilling over ivory wedding stationery",
    opening: "envelope",
    ink: "#623e47",
    paper: "#fbefe9",
    accent: "#965c63",
    firstName: "Lila",
    secondName: "Rowan",
    date: "2028-05-13T14:00:00+05:30",
    dateLabel: "Saturday, 13 May 2028",
    location: "The Peony House",
    setting: "A spring wedding",
    ceremony: "2:00 pm · The rose terrace",
    reception: "5:00 pm · The glasshouse",
    note: "Come for the vows and stay for a garden dinner among the spring roses.",
  },
  {
    slug: "cinematic-wedding",
    title: "Cinematic wedding",
    description: "A sweeping curtain reveal, candle glow and a still moment under the evening sky.",
    image: "/studio/creations/cinematic-wedding.webp",
    alt: "A golden arch behind ivory stationery, jasmine and silk",
    opening: "curtain",
    ink: "#313941",
    paper: "#f4eee6",
    accent: "#7b5e44",
    firstName: "Mira",
    secondName: "Theo",
    date: "2028-10-14T17:00:00+05:30",
    dateLabel: "Saturday, 14 October 2028",
    location: "The Lantern Pavilion",
    setting: "Under an autumn sky",
    ceremony: "5:00 pm · The pavilion steps",
    reception: "7:00 pm · The candle hall",
    note: "Meet us in the last of the daylight. We’ll dance together as the lanterns come on.",
  },
  {
    slug: "minimal-luxury",
    title: "Minimal luxury",
    description: "Quiet typography, textured paper and a single fold that makes the opening feel personal.",
    image: "/studio/creations/minimal-luxury.webp",
    alt: "Folded ivory paper with restrained gold detailing",
    opening: "folio",
    ink: "#38342e",
    paper: "#f7f4ed",
    accent: "#75634e",
    firstName: "Nina",
    secondName: "Eli",
    date: "2028-09-09T15:00:00+05:30",
    dateLabel: "Saturday, 9 September 2028",
    location: "The Linen Room",
    setting: "A small gathering",
    ceremony: "3:00 pm · The courtyard",
    reception: "5:30 pm · The linen room",
    note: "A few words, an afternoon together and supper with our closest friends.",
  },
  {
    slug: "traditional-celebration",
    title: "Traditional celebration",
    description: "Carved panels, saffron garlands and a warm invitation to gather with family.",
    image: "/studio/creations/traditional-celebration.webp",
    alt: "Saffron and terracotta stationery with fine gold borders and white jasmine",
    opening: "shutter",
    ink: "#5c362d",
    paper: "#f9ebd9",
    accent: "#9e532e",
    firstName: "Tara",
    secondName: "Arun",
    date: "2028-11-11T09:30:00+05:30",
    dateLabel: "Saturday, 11 November 2028",
    location: "The Marigold Courtyard",
    setting: "With both our families",
    ceremony: "9:30 am · The courtyard",
    reception: "12:30 pm · The family pavilion",
    note: "Our families invite you to share the morning rituals and a festive lunch.",
  },
  {
    slug: "modern-romantic",
    title: "Modern romantic",
    description: "Airy script and a blooming reveal in a language of mauve, plum and white.",
    image: "/studio/creations/modern-romantic.webp",
    alt: "Plum calla lilies over a mauve envelope and an ivory card",
    opening: "bloom",
    ink: "#49344a",
    paper: "#f7edf4",
    accent: "#85537d",
    firstName: "June",
    secondName: "Atlas",
    date: "2028-08-12T16:30:00+05:30",
    dateLabel: "Saturday, 12 August 2028",
    location: "The Magnolia Loft",
    setting: "An afternoon into evening",
    ceremony: "4:30 pm · The loft garden",
    reception: "7:00 pm · The long room",
    note: "A garden ceremony, dinner at one long table and a playlist made for dancing.",
  },
] as const satisfies readonly Creation[];

export function getCreation(slug: string): Creation | undefined {
  return creations.find((creation) => creation.slug === slug);
}
