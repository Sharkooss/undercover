// Paires de mots (civil / undercover) — proches mais distincts.
export interface WordPair {
  civil: string;
  undercover: string;
}

export const WORD_PAIRS: WordPair[] = [
  { civil: "Chat", undercover: "Chien" },
  { civil: "Café", undercover: "Thé" },
  { civil: "Vin", undercover: "Bière" },
  { civil: "Plage", undercover: "Piscine" },
  { civil: "Pizza", undercover: "Quiche" },
  { civil: "Métro", undercover: "Tramway" },
  { civil: "Guitare", undercover: "Violon" },
  { civil: "Neige", undercover: "Pluie" },
  { civil: "Lion", undercover: "Tigre" },
  { civil: "Roman", undercover: "BD" },
  { civil: "Vélo", undercover: "Trottinette" },
  { civil: "Fraise", undercover: "Framboise" },
  { civil: "Docteur", undercover: "Infirmier" },
  { civil: "Avion", undercover: "Hélicoptère" },
  { civil: "Montagne", undercover: "Colline" },
  { civil: "Beurre", undercover: "Margarine" },
  { civil: "Football", undercover: "Rugby" },
  { civil: "Piano", undercover: "Orgue" },
  { civil: "Sirop", undercover: "Confiture" },
  { civil: "Château", undercover: "Palais" },
  { civil: "Crayon", undercover: "Stylo" },
  { civil: "Requin", undercover: "Dauphin" },
  { civil: "Pomme", undercover: "Poire" },
  { civil: "Théâtre", undercover: "Cinéma" },
  { civil: "Nuage", undercover: "Brouillard" },
  { civil: "Boulanger", undercover: "Pâtissier" },
  { civil: "Chaussure", undercover: "Botte" },
  { civil: "Océan", undercover: "Lac" },
  { civil: "Sorcière", undercover: "Fée" },
  { civil: "Robot", undercover: "Androïde" },
  { civil: "Miel", undercover: "Sucre" },
  { civil: "Guêpe", undercover: "Abeille" },
  { civil: "Parapluie", undercover: "Parasol" },
  { civil: "Fromage", undercover: "Yaourt" },
  { civil: "Château de sable", undercover: "Igloo" },
  { civil: "Peintre", undercover: "Sculpteur" },
  { civil: "Salade", undercover: "Soupe" },
  { civil: "Carotte", undercover: "Radis" },
  { civil: "Pirate", undercover: "Corsaire" },
  { civil: "Guitariste", undercover: "Batteur" },
];

export function randomWordPair(): WordPair {
  return WORD_PAIRS[Math.floor(Math.random() * WORD_PAIRS.length)];
}
