export const galleryCategories = [
  "All",
  "Wedding",
  "Portrait",
  "Birthday",
  "Outdoor",
  "Corporate",
  "Traditional",
];

export const galleryDescriptions = {
  All: "Browse the complete collection across all six photography categories.",
  Wedding: "Ceremony details, couple portraits, and candid wedding-day moments.",
  Portrait: "Studio, editorial, and natural-light portraits with individual character.",
  Birthday: "Cake, candles, and the spontaneous joy of celebrating together.",
  Outdoor: "Golden-hour portraits, couples in nature, and landscape scenes.",
  Corporate: "Team portraits, business headshots, office moments, and events.",
  Traditional: "Indian dress, family customs, ceremonies, and cultural performances.",
};

const galleryRecords = [
  ["Wedding", "just-married-by-the-river", "A day to remember", "Bride and groom sharing a quiet moment outdoors after their wedding ceremony.", "0.78"],
  ["Wedding", "wedding-by-the-ocean", "A promise by the sea", "A couple in wedding attire standing together beside the ocean.", "0.82"],
  ["Wedding", "intimate-wedding-candid", "Just married", "Newlyweds sharing an affectionate candid moment on their wedding day.", "0.74"],
  ["Wedding", "vows-at-the-altar", "At the altar", "Newlyweds standing together at the altar during their ceremony.", "0.84"],
  ["Wedding", "garden-ceremony-details", "A garden ceremony", "An outdoor wedding ceremony arranged with flowers and soft-colored decor.", "1.22"],
  ["Wedding", "night-of-the-wedding", "Under the evening lights", "A newlywed couple silhouetted together during an evening celebration.", "0.78"],
  ["Wedding", "wedding-toast", "A toast to the two of you", "Wedding guests raising champagne glasses in celebration.", "1.15"],
  ["Wedding", "candlelit-wedding-reception", "The celebration begins", "A bride and groom celebrating with guests at their wedding reception.", "0.82"],

  ["Portrait", "artistic-portrait-in-red", "A study in red", "Creative portrait of a woman in a red dress against a dark background.", "0.78"],
  ["Portrait", "thoughtful-male-portrait", "A thoughtful portrait", "Close portrait of a man looking thoughtfully toward the camera.", "0.82"],
  ["Portrait", "portrait-in-a-straw-hat", "In her own light", "Editorial portrait of a woman wearing a straw hat.", "0.76"],
  ["Portrait", "monochrome-floral-portrait", "Quiet elegance", "Black-and-white portrait of a woman with a flower in her hair.", "0.78"],
  ["Portrait", "portrait-among-green-leaves", "Among the green", "Close-up portrait of a woman framed by green leaves.", "0.78"],
  ["Portrait", "natural-shadow-portrait", "Light and shadow", "Outdoor portrait with natural leaf shadows falling across a woman's face.", "0.82"],
  ["Portrait", "contemporary-glasses-portrait", "A familiar expression", "Natural portrait of a young woman wearing glasses.", "0.78"],
  ["Portrait", "studio-curly-hair-portrait", "Studio character", "Studio portrait of a woman with curly hair looking into the camera.", "0.78"],

  ["Birthday", "birthday-wishes-and-candles", "Birthday wishes", "A girl smiling at a birthday cake with a lit candle.", "0.82"],
  ["Birthday", "birthday-celebration-at-home", "A candle for the moment", "A woman celebrating her birthday with a cake and candle indoors.", "0.78"],
  ["Birthday", "outdoor-birthday-bubbles", "A little celebration", "A child enjoying bubbles during an outdoor birthday celebration.", "0.78"],
  ["Birthday", "child-and-birthday-cake", "The birthday cake", "A child holding a birthday cake outdoors.", "0.82"],
  ["Birthday", "colorful-third-birthday", "Three cheers", "A young girl celebrating her third birthday with a number balloon.", "0.78"],
  ["Birthday", "family-second-birthday", "Together for the candles", "Family celebrating a child's second birthday at a colorful party.", "1.15"],
  ["Birthday", "colorful-party-cake", "A cake made for the day", "A colorful decorated cake prepared for a child's birthday party.", "0.82"],
  ["Birthday", "children-around-birthday-cake", "The best kind of surprise", "Children gathering around a birthday cake at a party.", "1.18"],

  ["Outdoor", "sunset-couple-silhouette", "The last light", "A couple embracing in silhouette against a vivid sunset.", "0.78"],
  ["Outdoor", "relaxed-couple-in-summer", "A slower afternoon", "A couple relaxing beneath a large tree on a sunny day.", "0.82"],
  ["Outdoor", "couple-on-a-green-beach", "A quiet place together", "A couple sitting beside the sea in a lush green landscape.", "1.15"],
  ["Outdoor", "joyful-outdoor-wedding-couple", "A walk outdoors", "A couple in wedding attire posing outdoors with a bouquet.", "0.78"],
  ["Outdoor", "traditional-couple-on-tree-log", "Among the trees", "A couple in traditional clothing sitting together outdoors.", "0.82"],
  ["Outdoor", "couple-in-forest", "A moment in the forest", "A couple sharing a quiet moment among pine trees.", "1.16"],
  ["Outdoor", "lakeside-couple-portrait", "Beside the lake", "A couple standing together beside a calm lake.", "0.78"],
  ["Outdoor", "landscape-photography", "Open country", "A wide landscape photograph capturing the colors and scale of nature.", "1.2"],

  ["Corporate", "business-team-portrait-session", "A team in focus", "Business team gathered for a professional indoor group portrait.", "1.18"],
  ["Corporate", "diverse-team-studio-portrait", "Together at work", "A diverse group of professionals posing together in formal attire.", "0.82"],
  ["Corporate", "conference-room-meeting", "Ideas in the room", "Colleagues working together around a table in a conference room.", "1.18"],
  ["Corporate", "office-team-collaboration", "A shared project", "Professionals collaborating around a laptop in a modern office.", "0.82"],
  ["Corporate", "company-team-in-office", "The people behind the work", "A group of colleagues gathered in a bright office.", "1.15"],
  ["Corporate", "business-partners-portrait", "A professional portrait", "Two business colleagues standing together in suits.", "0.82"],
  ["Corporate", "conference-team-at-table", "A day of discussion", "A team meeting around a conference table at work.", "1.18"],
  ["Corporate", "modern-office-team-portrait", "The wider team", "A diverse business team photographed together in a modern office.", "1.18"],

  ["Traditional", "indian-bride-in-red", "A bridal portrait", "Indian bride wearing a red traditional wedding outfit and jewelry.", "0.78"],
  ["Traditional", "indian-wedding-ritual", "A family tradition", "A bride in a red sari taking part in a traditional Indian wedding ritual.", "1.15"],
  ["Traditional", "theyyam-cultural-performer", "A living tradition", "Theyyam performer in traditional costume in Kerala, India.", "0.78"],
  ["Traditional", "traditional-couple-portrait", "A celebration together", "A couple wearing traditional Indian attire at a wedding celebration.", "0.82"],
  ["Traditional", "kerala-classical-dancer", "In the rhythm", "A young classical dancer in traditional Kerala costume.", "0.78"],
  ["Traditional", "woman-in-green-saree", "A portrait in green", "Indian woman wearing a green saree and traditional jewelry.", "0.78"],
  ["Traditional", "henna-and-bangles-ceremony", "The details of a ritual", "Hands decorated with henna and bangles during a traditional Indian ceremony.", "1.15"],
  ["Traditional", "bengali-woman-in-yellow-saree", "A moment in yellow", "Bengali woman in a yellow saree photographed outdoors.", "0.78"],
];

export const galleryItems = galleryRecords.map(([category, filename, title, alt, ratio]) => ({
  src: `/images/gallery/${category.toLowerCase()}/${filename}.webp`,
  category,
  title,
  alt,
  ratio,
}));
