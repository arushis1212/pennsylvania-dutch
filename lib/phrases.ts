/** Everyday phrases for /phrases. Extra phrases beyond the course come from Omniglot (see lib/sources.ts). */

import { getVocab } from "./content";

export interface Phrase {
  deitsch: string;
  say: string;
  english: string;
}

export interface PhraseGroup {
  title: string;
  phrases: Phrase[];
}

function taught(id: string): Phrase {
  const v = getVocab(id);
  if (!v) throw new Error(`Unknown vocab id in phrases: ${id}`);
  return { deitsch: v.deitsh, say: v.phonetic, english: v.english };
}

export const PHRASE_GROUPS: PhraseGroup[] = [
  {
    title: "Hello and goodbye",
    phrases: [
      ...["hallo", "guder-mariye", "guder-daag"].map(taught),
      { deitsch: "Guder Nummidaag", say: "GOO-der NUUM-i-dawk", english: "Good afternoon" },
      ...["guder-owed", "gut-nacht", "wilkumm", "ade", "bis-schpeeder"].map(taught),
      { deitsch: "Bis widder", say: "biss VID-er", english: "Until we meet again" },
    ],
  },
  {
    title: "Meeting people",
    phrases: [
      ...["wie-bischt", "wie-gehts", "gut-danki", "wie-heescht-du", "ich-heess", "es-freet-mich"].map(taught),
      { deitsch: "Ich kumm vun …", say: "ikh kuum fuun", english: "I'm from …" },
      { deitsch: "Kannscht du Deitsch schwetze?", say: "kahnsht doo DYTSH SHVET-seh", english: "Can you speak Deitsch?" },
    ],
  },
  {
    title: "Being polite",
    phrases: ["sei-so-gut", "danki", "gern-gschehne", "es-dutt-mer-leed", "ya", "nee"].map(taught),
  },
  {
    title: "Holidays and good wishes",
    phrases: [
      { deitsch: "Frehlicher Grischtdaag", say: "FRAY-likh-er GRISHT-dawk", english: "Merry Christmas" },
      { deitsch: "En hallich Nei Yaahr", say: "en HAH-likh NY yawr", english: "Happy New Year" },
      { deitsch: "Froher Oschterdaag", say: "FROH-er OHSH-ter-dawk", english: "Happy Easter" },
      { deitsch: "Froher Gebortsdaag", say: "FROH-er geh-BORTS-dawk", english: "Happy birthday" },
      taught("fc-sei-gsund"),
    ],
  },
  {
    title: "At the table and the market",
    phrases: [
      { deitsch: "Ich bin hungrich.", say: "ikh bin HUUNG-rikh", english: "I am hungry." },
      { deitsch: "Ich hett gaern Kaffi.", say: "ikh het gairn KAHF-ee", english: "I would like coffee." },
      { deitsch: "Wieviel koscht sell?", say: "vee-FEEL kosht sell", english: "How much does that cost?" },
      { deitsch: "Noch eppes?", say: "nokh EP-ess", english: "Anything else?" },
    ],
  },
];
