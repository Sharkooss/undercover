// Paires de mots (civil / undercover) — proches mais distinctes, rangées par
// thème pour permettre de thématiser les manches.
export type CategoryId =
  | "food"
  | "animals"
  | "nature"
  | "places"
  | "objects"
  | "jobs"
  | "sports"
  | "culture"
  | "tech"
  | "fun"
  | "adult"
  | "dark";

export interface WordPair {
  civil: string;
  undercover: string;
  category: CategoryId;
}

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
}

interface Group {
  id: CategoryId;
  label: string;
  emoji: string;
  pairs: [string, string][];
}

const GROUPS: Group[] = [
  {
    id: "food",
    label: "Gastronomie",
    emoji: "🍽️",
    pairs: [
      ["Tiramisu", "Cheesecake"],
      ["Ravioli", "Gnocchi"],
      ["Guacamole", "Houmous"],
      ["Gaufre", "Pancake"],
      ["Macaron", "Meringue"],
      ["Cannelle", "Muscade"],
      ["Basilic", "Menthe"],
      ["Wasabi", "Moutarde"],
      ["Ketchup", "Mayonnaise"],
      ["Cornichon", "Câpre"],
      ["Chorizo", "Salami"],
      ["Camembert", "Brie"],
      ["Mozzarella", "Burrata"],
      ["Paella", "Risotto"],
      ["Lasagne", "Cannelloni"],
      ["Flan", "Panna cotta"],
      ["Praline", "Nougat"],
      ["Pistache", "Noisette"],
      ["Abricot", "Pêche"],
      ["Mangue", "Papaye"],
      ["Grenade", "Figue"],
      ["Poivron", "Piment"],
      ["Baguette", "Ciabatta"],
      ["Curry", "Colombo"],
      ["Chorba", "Minestrone"],
      ["Cidre", "Poiré"],
      ["Whisky", "Rhum"],
      ["Mojito", "Caïpirinha"],
      ["Champagne", "Prosecco"],
      ["Limonade", "Tonic"],
      ["Cappuccino", "Chocolat chaud"],
    ],
  },
  {
    id: "animals",
    label: "Animaux",
    emoji: "🐾",
    pairs: [
      ["Loutre", "Castor"],
      ["Furet", "Belette"],
      ["Lynx", "Guépard"],
      ["Panthère", "Jaguar"],
      ["Alpaga", "Lama"],
      ["Dromadaire", "Chameau"],
      ["Écureuil", "Tamia"],
      ["Hérisson", "Porc-épic"],
      ["Taupe", "Musaraigne"],
      ["Sanglier", "Phacochère"],
      ["Gnou", "Antilope"],
      ["Suricate", "Marmotte"],
      ["Koala", "Paresseux"],
      ["Bison", "Buffle"],
      ["Wapiti", "Renne"],
      ["Caméléon", "Iguane"],
      ["Salamandre", "Triton"],
      ["Scorpion", "Mille-pattes"],
      ["Morse", "Otarie"],
      ["Manchot", "Pingouin"],
      ["Narval", "Béluga"],
      ["Poulpe", "Calmar"],
      ["Crabe", "Homard"],
      ["Crevette", "Écrevisse"],
      ["Anguille", "Murène"],
      ["Méduse", "Anémone"],
      ["Hippocampe", "Étoile de mer"],
      ["Escargot", "Limace"],
      ["Héron", "Cigogne"],
      ["Colibri", "Libellule"],
      ["Luciole", "Coccinelle"],
      ["Corbeau", "Pie"],
      ["Faucon", "Aigle"],
      ["Hibou", "Chouette"],
    ],
  },
  {
    id: "nature",
    label: "Nature",
    emoji: "🌿",
    pairs: [
      ["Cactus", "Aloès"],
      ["Bambou", "Roseau"],
      ["Fougère", "Mousse"],
      ["Lierre", "Vigne"],
      ["Chêne", "Hêtre"],
      ["Bouleau", "Peuplier"],
      ["Sapin", "Cyprès"],
      ["Tulipe", "Jonquille"],
      ["Pivoine", "Camélia"],
      ["Lavande", "Romarin"],
      ["Ortie", "Chardon"],
      ["Tournesol", "Marguerite"],
      ["Nénuphar", "Lotus"],
      ["Truffe", "Girolle"],
      ["Aurore boréale", "Arc-en-ciel"],
      ["Tornade", "Ouragan"],
      ["Givre", "Rosée"],
      ["Grêle", "Verglas"],
      ["Comète", "Astéroïde"],
      ["Éclipse", "Solstice"],
      ["Constellation", "Galaxie"],
    ],
  },
  {
    id: "places",
    label: "Lieux & voyage",
    emoji: "🗺️",
    pairs: [
      ["Phare", "Balise"],
      ["Grotte", "Caverne"],
      ["Oasis", "Mirage"],
      ["Fjord", "Crique"],
      ["Geyser", "Cascade"],
      ["Volcan", "Cratère"],
      ["Dune", "Falaise"],
      ["Marais", "Étang"],
      ["Cloître", "Crypte"],
      ["Beffroi", "Clocher"],
      ["Donjon", "Rempart"],
      ["Igloo", "Yourte"],
      ["Cabane", "Chalet"],
      ["Écluse", "Barrage"],
      ["Aqueduc", "Viaduc"],
      ["Catacombes", "Cimetière"],
      ["Amphithéâtre", "Colisée"],
    ],
  },
  {
    id: "objects",
    label: "Objets",
    emoji: "🛋️",
    pairs: [
      ["Hamac", "Transat"],
      ["Bougie", "Lanterne"],
      ["Éventail", "Ventilateur"],
      ["Boussole", "Baromètre"],
      ["Sablier", "Chronomètre"],
      ["Loupe", "Longue-vue"],
      ["Jumelles", "Microscope"],
      ["Cadenas", "Verrou"],
      ["Trombone", "Agrafe"],
      ["Craie", "Fusain"],
      ["Aquarelle", "Gouache"],
      ["Vinyle", "Cassette"],
      ["Parchemin", "Papyrus"],
      ["Chandelier", "Lustre"],
      ["Tabouret", "Pouf"],
      ["Rideau", "Store"],
      ["Oreiller", "Traversin"],
      ["Couette", "Plaid"],
      ["Cocotte", "Marmite"],
      ["Louche", "Écumoire"],
      ["Fouet", "Batteur"],
      ["Passoire", "Tamis"],
      ["Entonnoir", "Pipette"],
    ],
  },
  {
    id: "jobs",
    label: "Métiers",
    emoji: "👷",
    pairs: [
      ["Notaire", "Huissier"],
      ["Architecte", "Ingénieur"],
      ["Chirurgien", "Dentiste"],
      ["Menuisier", "Ébéniste"],
      ["Forgeron", "Serrurier"],
      ["Potier", "Verrier"],
      ["Horloger", "Bijoutier"],
      ["Tailleur", "Couturier"],
      ["Boucher", "Charcutier"],
      ["Vigneron", "Brasseur"],
      ["Berger", "Éleveur"],
      ["Astronaute", "Aviateur"],
      ["Archéologue", "Paléontologue"],
      ["Magicien", "Illusionniste"],
      ["Acrobate", "Jongleur"],
      ["Funambule", "Trapéziste"],
      ["Sommelier", "Barman"],
      ["Facteur", "Coursier"],
      ["Bibliothécaire", "Archiviste"],
    ],
  },
  {
    id: "sports",
    label: "Sports & jeux",
    emoji: "⚽",
    pairs: [
      ["Escalade", "Spéléologie"],
      ["Surf", "Kitesurf"],
      ["Plongée", "Apnée"],
      ["Aviron", "Canoë"],
      ["Escrime", "Boxe"],
      ["Judo", "Karaté"],
      ["Tennis", "Badminton"],
      ["Squash", "Padel"],
      ["Hockey", "Handball"],
      ["Golf", "Pétanque"],
      ["Fléchettes", "Billard"],
      ["Échecs", "Dames"],
      ["Bowling", "Curling"],
      ["Snowboard", "Luge"],
      ["Parapente", "Deltaplane"],
      ["Tir à l'arc", "Sarbacane"],
      ["Équitation", "Polo"],
      ["Marathon", "Triathlon"],
    ],
  },
  {
    id: "culture",
    label: "Culture & spectacle",
    emoji: "🎭",
    pairs: [
      ["Opéra", "Comédie musicale"],
      ["Ballet", "Flamenco"],
      ["Marionnette", "Ventriloque"],
      ["Cirque", "Cabaret"],
      ["Feu d'artifice", "Lampion"],
      ["Carnaval", "Mascarade"],
      ["Tarot", "Horoscope"],
      ["Origami", "Calligraphie"],
      ["Graffiti", "Fresque"],
      ["Mosaïque", "Vitrail"],
      ["Tatouage", "Henné"],
      ["Manga", "Comics"],
      ["Sonnet", "Haïku"],
      ["Fable", "Conte"],
      ["Charade", "Rébus"],
      ["Documentaire", "Reportage"],
    ],
  },
  {
    id: "tech",
    label: "Sciences & tech",
    emoji: "🛰️",
    pairs: [
      ["Drone", "Satellite"],
      ["Robot", "Automate"],
      ["Wifi", "Bluetooth"],
      ["Souris", "Manette"],
      ["Webcam", "Micro"],
      ["Hologramme", "Mirage"],
      ["Kaléidoscope", "Prisme"],
    ],
  },
  {
    id: "fun",
    label: "Fête & mode",
    emoji: "🎉",
    pairs: [
      ["Toupie", "Yoyo"],
      ["Dominos", "Mikado"],
      ["Manège", "Grande roue"],
      ["Toboggan", "Tyrolienne"],
      ["Piñata", "Cotillon"],
      ["Confetti", "Serpentin"],
      ["Guirlande", "Banderole"],
      ["Béret", "Casquette"],
      ["Turban", "Bandana"],
      ["Écharpe", "Foulard"],
      ["Sabot", "Espadrille"],
      ["Sandale", "Tong"],
      ["Nœud papillon", "Cravate"],
      ["Bracelet", "Bague"],
      ["Cape", "Poncho"],
      ["Moufle", "Gant"],
    ],
  },
  {
    id: "adult",
    label: "+18",
    emoji: "🔞",
    pairs: [
      ["Préservatif", "Pilule"],
      ["Sperme", "Cyprine"],
      ["Capote", "Godemichet"],
      ["Levrette", "Missionnaire"],
      ["Fellation", "Cunnilingus"],
      ["Masturbation", "Branlette"],
      ["Plan à trois", "Partouze"],
      ["Sextape", "Nude"],
      ["Orgasme", "Éjaculation"],
      ["Fessée", "Suçon"],
      ["Point G", "Clitoris"],
      ["Vibromasseur", "Plug anal"],
      ["Préliminaires", "Sodomie"],
      ["Gueule de bois", "Coma éthylique"],
      ["Tinder", "Meetic"],
      ["Strip-tease", "Pole dance"],
      ["Cougar", "Gigolo"],
      ["Escort", "Camgirl"],
      ["Club échangiste", "Sauna libertin"],
      ["Menottes", "Fouet"],
      ["Aphrodisiaque", "Viagra"],
      ["Nuisette", "Guêpière"],
    ],
  },
  {
    id: "dark",
    label: "Humour noir",
    emoji: "🖤",
    pairs: [
      ["Curé", "Imam"],
      ["Bible", "Coran"],
      ["Confession", "Ramadan"],
      ["Bénitier", "Tapis de prière"],
      ["Église", "Mosquée"],
      ["Pape", "Ayatollah"],
      ["Communion", "Circoncision"],
      ["Secte", "Franc-maçonnerie"],
      ["Complotiste", "Platiste"],
      ["Dictateur", "Tyran"],
      ["Facho", "Extrémiste"],
      ["Nudiste", "Exhibitionniste"],
      ["Beauf", "Bobo"],
      ["Adultère", "Divorce"],
      ["Belle-mère", "Ex"],
      ["Contrôle fiscal", "Redressement"],
      ["Alcoolique", "Toxicomane"],
      ["Chômeur", "RSA"],
      ["Pet", "Rot"],
      ["Diarrhée", "Constipation"],
      ["Vomi", "Gerbe"],
      ["Doigt d'honneur", "Insulte"],
    ],
  },
];

export const CATEGORIES: Category[] = GROUPS.map(({ id, label, emoji }) => ({
  id,
  label,
  emoji,
}));

export const WORD_PAIRS: WordPair[] = GROUPS.flatMap((g) =>
  g.pairs.map(([civil, undercover]) => ({
    civil,
    undercover,
    category: g.id,
  })),
);

/**
 * Tire une paire au hasard, en se limitant aux catégories fournies.
 * Si la liste est vide/absente, toutes les catégories sont utilisées.
 */
export function randomWordPair(categories?: CategoryId[]): WordPair {
  const pool =
    categories && categories.length
      ? WORD_PAIRS.filter((p) => categories.includes(p.category))
      : WORD_PAIRS;
  const list = pool.length ? pool : WORD_PAIRS;
  return list[Math.floor(Math.random() * list.length)];
}
