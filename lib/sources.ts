/** Reference works the course content is checked against. Shown on /about. */

export interface Source {
  name: string;
  url: string;
  use: string;
}

export const SOURCES: Record<string, Source> = {
  padutchdictionary: {
    name: "Pennsylvania Dutch Dictionary (padutchdictionary.com)",
    url: "https://padutchdictionary.com/",
    use: "Spelling, meaning, gender and plurals. Built on Marcus Lambert's 1924 dictionary, in Buffington-Barba-Beam spelling.",
  },
  wiktionary: {
    name: "Wiktionary: Pennsylvania German entries",
    url: "https://en.wiktionary.org/wiki/Category:Pennsylvania_German_lemmas",
    use: "A second check on spelling, gender and plurals, plus pronunciation in IPA.",
  },
  omniglot: {
    name: "Omniglot: Useful phrases in Pennsylvania German",
    url: "https://omniglot.com/language/phrases/pennsylvaniagerman.htm",
    use: "Greetings and everyday phrases.",
  },
  padutch101: {
    name: "PA Dutch 101",
    url: "https://padutch101.com/services-and-resources/pa-dutch-learning-resources/",
    use: "Verb charts for sei, hawwe, geh and duh, from Richard Shedenhelm's drills.",
  },
  mki: {
    name: "Max Kade Institute, University of Wisconsin-Madison",
    url: "https://language.mki.wisc.edu/essays/pennsylvania-dutch/",
    use: "History of the language, who speaks it, and recordings of real speakers.",
  },
};
