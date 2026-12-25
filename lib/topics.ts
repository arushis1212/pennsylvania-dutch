/** Landing-page copy for each unit's word list (/words/[slug]). */

export interface Topic {
  slug: string;
  unitId: string;
  /** Short link label. */
  name: string;
  /** Page H1 and title tag. */
  title: string;
  description: string;
  /** Direct answer shown first on the page. */
  intro: string;
  /** Things worth knowing that a bare list doesn't tell you. */
  notes: string[];
}

export const TOPICS: Topic[] = [
  {
    slug: "greetings",
    unitId: "greetings",
    name: "Greetings",
    title: "Pennsylvania Dutch Greetings and Polite Words",
    description: "How to say hello, good morning, thank you and goodbye in Pennsylvania Dutch, with pronunciation for every phrase.",
    intro: "To say hello in Pennsylvania Dutch, use “Hallo” or a time-of-day greeting such as “Guder Mariye” (good morning). “Danki” is thank you, and “Mach's gut” is goodbye.",
    notes: [
      "“Wie bischt du?” asks how someone is. “Wie heescht du?” asks their name. One syllable apart, so listen closely.",
      "“Mach's gut” literally means “make it good.”",
      "“Nee” is no. “Nein” sounds like the German word for no, but in Deitsch it is the number nine.",
    ],
  },
  {
    slug: "family-home",
    unitId: "family-home",
    name: "Family & home",
    title: "Family and Home Words in Pennsylvania Dutch",
    description: "Pennsylvania Dutch words for mother, father, grandparents, baby, rooms and furniture, with pronunciation, gender and plurals.",
    intro: "In Pennsylvania Dutch, mother is “Mudder,” father is “Vadder,” grandmother is “Grossmammi” and grandfather is “Grossdaadi.” The house is “es Haus” and the kitchen is “die Kich.”",
    notes: [
      "“Mei” means my and doesn't change in the basic form: mei Mudder, mei Vadder, mei Haus.",
      "“Schtubb” is the general word for a room.",
      "One “Kind,” several “Kinner.”",
    ],
  },
  {
    slug: "farm-animals",
    unitId: "farm-animals",
    name: "Farm & animals",
    title: "Farm Animals in Pennsylvania Dutch",
    description: "Horse, cow, chicken, pig and more in Pennsylvania Dutch, with pronunciation, gender, plurals and farm words.",
    intro: "Horse is “Gaul” in Pennsylvania Dutch, cow is “Kuh,” dog is “Hund,” chicken is “Hinkel” and pig is “Sau.” The barn is “die Scheier.”",
    notes: [
      "Many plurals change the vowel instead of adding an s: Gaul becomes Geil, and Kuh becomes Kieh.",
      "Some animals look the same in the plural: Hinkel, Schof and Hund.",
      "“Fens” (fence) was borrowed from English. An older word, “Zau,” is rare.",
    ],
  },
  {
    slug: "numbers-days-time",
    unitId: "numbers-time",
    name: "Numbers, days & time",
    title: "Pennsylvania Dutch Numbers, Days of the Week and Time",
    description: "Count in Pennsylvania Dutch from eens to hunnert, name the days of the week and tell the time, with pronunciation.",
    intro: "Counting to ten in Pennsylvania Dutch goes eens, zwee, drei, vier, fimf, sex, siwwe, acht, nein, zehe. The days of the week are Sunndaag, Muundaag, Dinschdaag, Mittwoch, Dunnerschdaag, Freidaag and Samschdaag.",
    notes: [
      "The teens end in -zeh (dreizeh, 13). The tens end in -sich or -zich (zwansich, 20).",
      "“Mariye” does double duty: der Mariye is the morning, and mariye on its own is tomorrow.",
      "“Uhr” means both clock and o'clock: Es is drei Uhr.",
    ],
  },
  {
    slug: "food",
    unitId: "food",
    name: "Food & meals",
    title: "Pennsylvania Dutch Food Words",
    description: "Pennsylvania Dutch words for bread, butter, potatoes, pie and meals, plus how to say you're hungry and ask politely.",
    intro: "Bread is “Brot” in Pennsylvania Dutch, butter is “Budder,” potatoes are “Grumbiere” and pie is “Boi.” To say you are hungry, say “Ich bin hungrich.”",
    notes: [
      "“Grumbiere” comes from “ground pears,” a much better name for potatoes.",
      "“Boi” was borrowed from English pie.",
      "Breakfast is literally “morning eating” (Mariye-esse), and supper is “night eating” (Nachtesse).",
    ],
  },
  {
    slug: "weather-seasons",
    unitId: "weather-seasons",
    name: "Weather & seasons",
    title: "Weather and Seasons in Pennsylvania Dutch",
    description: "Talk about rain, snow, sun and the four seasons in Pennsylvania Dutch, with pronunciation and example sentences.",
    intro: "Weather is “Wedder” in Pennsylvania Dutch. “Es reggert” means it's raining and “Es schneet” means it's snowing. The seasons are Friehyaahr, Summer, Haerbscht and Winder.",
    notes: [
      "Compare things with -er and “as”: Der Winder is kelder as der Summer (winter is colder than summer).",
      "Autumn has a second name, “Schpotyaahr” (late year), to match “Friehyaahr” (early year) for spring.",
      "“Wedder” can also mean a storm.",
    ],
  },
  {
    slug: "market-shopping",
    unitId: "market-day",
    name: "Market & shopping",
    title: "Shopping and Market Words in Pennsylvania Dutch",
    description: "Buy, sell and ask the price in Pennsylvania Dutch. Market words with pronunciation, gender, plurals and useful phrases.",
    intro: "To ask how much something costs in Pennsylvania Dutch, say “Wieviel koscht sell?” To buy is “kaafe,” to sell is “verkaafe,” cheap is “billich” and expensive is “deier.”",
    notes: [
      "Fruit is “Obscht.” Careful: “Frucht” looks like it should mean fruit, but it usually means grain.",
      "“Eppel” is the plural. One apple is an “Appel.”",
      "“Noch eppes?” is a quick way to ask “Anything else?”",
    ],
  },
  {
    slug: "community-faith",
    unitId: "faith-community",
    name: "Community & faith",
    title: "Community and Faith Words in Pennsylvania Dutch",
    description: "Pennsylvania Dutch words for neighbor, friend, church, blessing and peace, with pronunciation, gender and plurals.",
    intro: "Neighbor is “Nochber” in Pennsylvania Dutch, friend is “Freind,” church is “Kaerich” and blessing is “Sege.” “Sei gsund” is a warm way to wish someone well.",
    notes: [
      "“Gmee” means a congregation, and by extension the community around it.",
      "“Mir” means both we and to me. The verb tells you which.",
      "These words are taught as everyday language, not as doctrine.",
    ],
  },
  {
    slug: "tools-building",
    unitId: "barn-raising",
    name: "Tools & building",
    title: "Tools and Building Words in Pennsylvania Dutch",
    description: "Barn-raising vocabulary in Pennsylvania Dutch: hammer, nail, ladder, roof, plus how to say “let's” and talk about the past.",
    intro: "Hammer is “Hammer” in Pennsylvania Dutch, nail is “Naggel,” ladder is “Leeder” and roof is “Dach.” “Mir hen die Scheier gebaut” means we built the barn.",
    notes: [
      "Mind your vowels: a “Leeder” is a ladder, but “Ledder” is leather.",
      "Talk about the past with hawwe plus a past form: mir hen gebaut (we built), mir hen gschafft (we worked).",
      "“Loss uns” plus a verb means let's: Loss uns schaffe!",
    ],
  },
];

export const getTopic = (slug: string) => TOPICS.find((t) => t.slug === slug);
export const topicForUnit = (unitId: string) => TOPICS.find((t) => t.unitId === unitId);
