export const invitationCategories = [
  "All Invitations", "Wedding", "Muslim", "Hindu", "Christian", "Birthday", "Baby Celebrations", "Engagement", "Other Occasions",
] as const;

type Category = Exclude<(typeof invitationCategories)[number], "All Invitations">;

type LibraryItem = {
  slug: string;
  href?: string;
  assetPath?: string;
  title: string;
  categories: readonly Category[];
  description: string;
  alt: string;
};

export const invitationLibrary: readonly LibraryItem[] = [
  { slug: "christian-sacred-promise", href: "/demo/christian-sacred-promise", assetPath: "/invitations/christian-sacred-promise", title: "The Sacred Promise", categories: ["Wedding", "Christian"], description: "Enter a candlelit Kerala church, open a Bible, and reveal Joel and Anna’s wedding date inside a ring box.", alt: "Carved rosewood church doors framed by white roses and jasmine" },
  { slug: "christian-heaven-forever", href: "/demo/christian-heaven-forever", assetPath: "/invitations/christian-heaven-forever", title: "Heaven & Forever", categories: ["Wedding", "Christian"], description: "Untie an ivory bow and step into Joel and Anna’s enchanted garden, with an album and a pearl-sealed save-the-date.", alt: "An ivory silk bow surrounded by pearl strands and white roses" },
  { slug: "ruby-romance", href: "/demo/ruby-romance", assetPath: "/invitations/ruby-romance", title: "The Ruby Romance", categories: ["Wedding"], description: "Sweep away ruby glitter, part the velvet curtains and unfold Aditya and Meera’s wedding letter.", alt: "Ruby velvet curtains framed by red roses and antique gold" },
  { slug: "birthday-magic", href: "/demo/birthday-magic", assetPath: "/invitations/birthday-magic", title: "The Birthday Magic", categories: ["Birthday"], description: "Open Kiara’s ribbon-tied gift, pop pastel balloons and blow out five birthday candles.", alt: "A rose-pink gift with a satin bow in a pastel illustrated salon" },
  { slug: "vishnu-arya-royal", href: "/demo/vishnu-arya-royal", assetPath: "/invitations/vishnu-arya/royal", title: "Royal Kerala Wedding", categories: ["Wedding", "Hindu"], description: "Pass through emerald doors into a jasmine-draped Kerala mandapam.", alt: "Ornamental emerald doors framed by jasmine and brass lamps" },
  { slug: "vishnu-arya-traditional", href: "/demo/vishnu-arya-traditional", assetPath: "/invitations/vishnu-arya/traditional", title: "Traditional Love Story", categories: ["Wedding", "Hindu"], description: "Unfold a rosewood and lotus-painted folio, from the couple’s story to their wedding letter.", alt: "Carved rosewood doors decorated with jasmine and a lotus motif" },
  { slug: "the-pink-dream", title: "The Pink Dream", categories: ["Birthday"], description: "A couture dollhouse, a ribbon-wrapped surprise, and a birthday cake reveal.", alt: "An original rose-pink couture birthday palace" },
  { slug: "our-love-story", title: "Our Love Story", categories: ["Wedding"], description: "Open a love letter, leaf through memories, and scratch to reveal the date.", alt: "A romantic illustrated scene from a couple’s story" },
  { slug: "the-royal-nikkah", title: "The Royal Nikkah", categories: ["Wedding", "Muslim"], description: "Enter an illuminated palace and unfold a letter framed in jasmine.", alt: "Carved emerald palace doors illuminated by amber lanterns" },
  { slug: "the-sacred-knot", title: "The Sacred Knot", categories: ["Wedding", "Hindu"], description: "Light a brass lamp and discover a Kerala wedding framed in marigolds.", alt: "A marigold-draped traditional South Indian setting" },
  { slug: "forever-in-faith", title: "Forever in Faith", categories: ["Wedding", "Christian"], description: "Open chapel doors to stained glass, bells, and a candlelit ceremony.", alt: "An illustrated chapel with stained glass and white roses" },
  { slug: "birthday-wonderland", title: "Birthday Wonderland", categories: ["Birthday"], description: "Pop balloons, unwrap a gift, and blow out the birthday candles.", alt: "An original colorful birthday party world" },
  { slug: "little-miracle", title: "Little Miracle", categories: ["Baby Celebrations"], description: "Follow a teddy bear through a cloud-filled storybook to a hidden name.", alt: "A storybook teddy bear in a cloud-filled pastel night sky" },
  { slug: "midnight-elegance", title: "Midnight Elegance", categories: ["Engagement"], description: "Lift the silk and discover a black-and-gold evening beneath a night sky.", alt: "Black silk and gold details for an evening invitation" },
  { slug: "once-upon-a-time", title: "Once Upon a Time", categories: ["Wedding"], description: "Turn the pages of an enchanted forest wedding and discover its date.", alt: "An original fairytale forest wedding illustration" },
  { slug: "home-sweet-home", title: "Home Sweet Home", categories: ["Other Occasions"], description: "Open the front door and follow a garden path into a housewarming.", alt: "A welcoming illustrated house and garden" },
  { slug: "heavens-little-blessing", title: "Heaven’s Little Blessing", categories: ["Christian", "Other Occasions"], description: "Follow a dove through luminous clouds to a baptism invitation.", alt: "White doves and light in a gold and ivory baptism illustration" },
  { slug: "destination-forever", title: "Destination Forever", categories: ["Wedding", "Other Occasions"], description: "Open a stamped passport, follow the route, and reveal the wedding boarding pass.", alt: "An illustrated passport and destination from a travel invitation" },
] as const;
