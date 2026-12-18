// Données simulées, tirées de réponses réelles de l'API et réduites aux champs utilisés.
// Fichier supprimé lors du branchement sur l'API réelle.
import type { AuthorResponse, SearchResponse, SubjectResponse, WorkResponse } from "./openlibrary";

// /subjects/fantasy.json
export const MOCK_SUBJECT: SubjectResponse = {
  works: [
    {
      key: "/works/OL138052W",
      title: "Alice's Adventures in Wonderland",
      cover_id: 10527843,
      first_publish_year: 1865,
      authors: [{ key: "/authors/OL22098A", name: "Lewis Carroll" }],
    },
    {
      key: "/works/OL18417W",
      title: "The Wonderful Wizard of Oz",
      cover_id: 552443,
      first_publish_year: 1899,
      authors: [{ key: "/authors/OL23431A", name: "L. Frank Baum" }],
    },
    {
      key: "/works/OL259010W",
      title: "A Midsummer Night's Dream",
      cover_id: 7205924,
      first_publish_year: 1600,
      authors: [{ key: "/authors/OL9388A", name: "William Shakespeare" }],
    },
    {
      key: "/works/OL24034W",
      title: "Treasure Island",
      cover_id: 13859660,
      first_publish_year: 1880,
      authors: [{ key: "/authors/OL25963A", name: "Robert Louis Stevenson" }],
    },
    {
      key: "/works/OL20600W",
      title: "Gulliver's Travels",
      cover_id: 12717083,
      first_publish_year: 1726,
      authors: [{ key: "/authors/OL24522A", name: "Jonathan Swift" }],
    },
    {
      // La réponse réelle contient une centaine d'auteurs : quatre suffisent pour le test
      key: "/works/OL1527356W",
      title: "Le avventure di Pinocchio",
      cover_id: 8597022,
      first_publish_year: 1883,
      authors: [
        { key: "/authors/OL162098A", name: "Carlo Collodi" },
        { key: "/authors/OL10030511A", name: "Enrico Mazzanti" },
        { key: "/authors/OL2660065A", name: "Gioia Fiammenghi" },
        { key: "/authors/OL6014133A", name: "Charles Copeland" },
      ],
    },
    {
      key: "/works/OL15449W",
      title: "The Princess and the Goblin",
      cover_id: 14363454,
      first_publish_year: 1872,
      authors: [{ key: "/authors/OL23082A", name: "George MacDonald" }],
    },
    {
      // Couverture et année retirées volontairement, pour tester leur absence
      key: "/works/OL262460W",
      title: "The Lost World",
      authors: [{ key: "/authors/OL161167A", name: "Arthur Conan Doyle" }],
    },
  ],
};

// /search.json?q=dune
export const MOCK_SEARCH: SearchResponse = {
  docs: [
    {
      key: "/works/OL893414W",
      title: "Dune",
      author_name: ["Frank Herbert"],
      cover_i: 11481354,
      first_publish_year: 1965,
    },
    {
      key: "/works/OL893461W",
      title: "Dune Messiah",
      author_name: ["Frank Herbert"],
      cover_i: 980253,
      first_publish_year: 1969,
    },
    {
      key: "/works/OL893516W",
      title: "Les Enfants de Dune",
      author_name: ["Frank Herbert"],
      cover_i: 6976407,
      first_publish_year: 1976,
    },
  ],
};

// /works/OL138052W.json (texte de la description remplacé)
export const MOCK_WORK: WorkResponse = {
  key: "/works/OL138052W",
  title: "Alice's Adventures in Wonderland",
  covers: [10527843, 6460011, 10541610],
  description: {
    type: "/type/text",
    value: "Texte simulé : en suivant un lapin blanc, Alice tombe dans un terrier et découvre un monde absurde.",
  },
  subjects: ["Fiction, fantasy, general", "Fantasy & Magic", "Imagination & Play"],
  authors: [{ author: { key: "/authors/OL22098A" } }],
};

// /authors/OL22098A.json (texte de la biographie remplacé)
export const MOCK_AUTHOR: AuthorResponse = {
  key: "/authors/OL22098A",
  name: "Lewis Carroll",
  birth_date: "January 27, 1832",
  death_date: "January 14, 1898",
  photos: [6285807],
  bio: {
    type: "/type/text",
    value: "Texte simulé : écrivain et mathématicien britannique, auteur des aventures d'Alice.",
  },
};
