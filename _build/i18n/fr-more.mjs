// Textes français : tous les vainqueurs, quiz enrichi, frise « un an, un vainqueur », autres catégories
export default {
  nav: { winners: "Tous les vainqueurs", classes: "LMP2 et LMGT3" },
  explore: [
    ["Vainqueurs.html", "🏆", "Tous les vainqueurs", "Les 94 éditions, à filtrer par constructeur, pays, pilote ou décennie."],
    ["Categories.html", "🏎️", "LMP2 et LMGT3", "Les deux autres catégories et leurs vainqueurs récents."],
  ],
  winners: {
    title: "Tous les vainqueurs des 24 Heures du Mans de 1923 à 2026",
    desc: "La liste complète des vainqueurs des 24 Heures du Mans, à rechercher et filtrer par constructeur, pays, pilote ou décennie, avec les pilotes les plus titrés.",
    eyebrow: "1923 → 2026", h1: ["Tous les", "vainqueurs"],
    lead: "Les 94 éditions dans un seul tableau. Recherchez un pilote, filtrez par constructeur, pays ou décennie, et cliquez sur un nom pour voir toutes ses victoires.",
    search: "Rechercher un pilote, une voiture…", allMakes: "Tous les constructeurs", allCountries: "Tous les pays", allDecades: "Toutes les décennies",
    reset: "Effacer les filtres", count: n => `${n} édition${n > 1 ? "s" : ""}`, none: "Aucune édition ne correspond à ces filtres.",
    cols: ["Année", "Constructeur", "Voiture", "Pilotes", "Tours", "Distance"],
    topTitle: "Les pilotes les plus titrés", topLead: "Pilotes ayant gagné au moins trois fois au classement général. Cliquez sur un nom pour filtrer le tableau.",
    wins: n => `${n} victoires`, note: "Distances calculées à partir du nombre de tours et de la longueur du circuit à chaque époque (estimation à quelques kilomètres près).",
  },
  quiz: {
    levels: [["easy", "Facile", "Les questions du site"], ["medium", "Moyen", "Un peu d'histoire en plus"], ["expert", "Expert", "Un siècle de vainqueurs"]],
    level: "Niveau",
    tWinner: y => `Quel constructeur a gagné les 24 Heures du Mans en ${y} ?`,
    tYear: (m, d) => `En quelle année ${d} a-t-il gagné les 24 Heures avec ${m} ?`,
    tCount: m => `Combien de victoires au classement général compte ${m} ?`,
    tCountry: (d, y) => `De quel pays vient ${d}, vainqueur en ${y} ?`,
    wWinner: (y, m, car) => `En ${y}, la victoire est revenue à ${m} avec la ${car}.`,
    wYear: (y, car) => `C'était en ${y}, au volant de la ${car}.`,
    wCount: (m, n, years) => `${m} compte ${n} victoires (${years}).`, // posée seulement pour les constructeurs ayant au moins 2 victoires
    wCountry: (d, c) => `${d} est originaire de : ${c}.`,
  },
  picker: {
    eyebrow: "Un an, un vainqueur", title: "Choisissez une année", lead: "Faites glisser le curseur ou utilisez les flèches pour voir le vainqueur de chaque édition.",
    prev: "Année précédente", next: "Année suivante", laps: "tours", noRace: "Pas de course cette année-là",
  },
  classes: {
    title: "LMP2 et LMGT3 : les autres catégories des 24 Heures du Mans",
    desc: "Les catégories LMP2 et LMGT3 (et GTE avant 2024) : voitures, règles et vainqueurs de 2021 à 2026.",
    eyebrow: "Sur la piste avec les hypercars", h1: ["LMP2", "et LMGT3"],
    lead: "Les hypercars jouent la victoire au général, mais près de la moitié du plateau court dans deux autres catégories, avec leur propre classement et leur propre podium.",
    lmp2: ["LMP2", "Les prototypes privés", "Tous les concurrents utilisent le même châssis, l'Oreca 07, et le même moteur V8 Gibson : c'est l'équipe et les pilotes qui font la différence. Les équipages mêlent pilotes professionnels et pilotes amateurs, ce qui en fait une catégorie très ouverte. Plus lentes que les hypercars de quelques secondes au tour, les LMP2 en sont parfois très proches."],
    gt: ["LMGT3", "Les voitures de série", "Depuis 2024, la catégorie GT utilise des voitures dérivées de modèles de route, au règlement GT3. On y retrouve de nombreuses marques, parmi lesquelles Ferrari, Porsche, Aston Martin, Corvette, BMW, Ford, Lexus et McLaren. Avant 2024, la catégorie s'appelait GTE, divisée en GTE Pro (pilotes professionnels) et GTE Am (amateurs)."],
    winnersTitle: "Les vainqueurs de catégorie depuis 2021", cols: ["Année", "Catégorie", "Équipe", "Voiture et pilotes"],
    gteNote: "En 2021 et 2022, la catégorie GT était divisée en GTE Pro et GTE Am. En 2023, seule la GTE Am était encore courue.",
  },
};
