// Textes français : statistiques, historique des écuries, 24 heures en une page (décembre 2026)
export default {
  nav: { stats: "Statistiques", day: "24 heures en une page" },
  explore: [
    ["Statistiques.html", "📈", "Statistiques", "Un siècle de course en graphiques : victoires, distances, vitesses, nationalités."],
    ["Course24h.html", "🌗", "24 heures en une page", "Vivez la course heure par heure, du départ au drapeau à damier."],
  ],
  countries: { GBR: "Royaume-Uni", FRA: "France", ITA: "Italie", DEU: "Allemagne", USA: "États-Unis", BEL: "Belgique", DNK: "Danemark", JPN: "Japon", SUI: "Suisse", NZL: "Nouvelle-Zélande", AUS: "Australie", AUT: "Autriche", NLD: "Pays-Bas", ESP: "Espagne", ARG: "Argentine", SWE: "Suède", FIN: "Finlande", CAN: "Canada", MEX: "Mexique", MON: "Monaco", POL: "Pologne", CHN: "Chine" },

  stats: {
    title: "Statistiques des 24 Heures du Mans de 1923 à 2026 en graphiques",
    desc: "Victoires par constructeur, distances et vitesses des vainqueurs, constructeurs par décennie et nationalités des pilotes : un siècle des 24 Heures du Mans en graphiques interactifs.",
    eyebrow: "1923 → 2026", h1: ["Un siècle", "en chiffres"],
    lead: "94 éditions, des dizaines de constructeurs et des centaines de pilotes : toute l'histoire de la course en graphiques interactifs. Survolez ou touchez les courbes pour les détails.",
    kpis: [["editions", "éditions disputées"], ["makes", "constructeurs vainqueurs"], ["drivers", "pilotes vainqueurs différents"], ["record", "km : record de distance (2010)"]],
    racesTitle: "La course des constructeurs", racesLead: "Nombre de victoires cumulées au fil des années. Cliquez sur un nom pour l'afficher ou le masquer.",
    distTitle: "Toujours plus loin, toujours plus vite", distLead: "Distance parcourue par le vainqueur chaque année. Passez en mode vitesse pour voir sa moyenne sur 24 heures.",
    distBtn: "Distance (km)", speedBtn: "Vitesse moyenne (km/h)",
    gaps: "Pas de course en 1936 ni de 1940 à 1948.",
    notes: [[1955, "Tragédie du Mans"], [1971, "Porsche 917"], [1990, "Chicanes des Hunaudières"], [2010, "Record : 5 410 km"], [2024, "Pluie et neutralisations"]],
    heatTitle: "Qui a gagné, et quand ?", heatLead: "Victoires de chaque constructeur par décennie. Plus la case est foncée, plus il a dominé.",
    natTitle: "Les nationalités des vainqueurs", natLead: "Nombre de victoires remportées par des pilotes de chaque pays (un équipage de trois pilotes compte trois fois).",
    method: "Sources : Wikipedia (liste des vainqueurs et longueur du circuit à chaque époque). Les distances sont calculées à partir du nombre de tours et de la longueur du tracé : ce sont des estimations, à quelques kilomètres près. Allemagne de l'Ouest et Allemagne réunifiée sont regroupées.",
    tipWins: "victoires", tipLaps: "tours", unitKm: "km", unitKmh: "km/h",
  },

  history: {
    title: "Au Mans depuis 1923", lead: (n, name) => n ? `${name} compte ${n} victoire${n > 1 ? "s" : ""} au classement général. Chaque point de couleur est une victoire.` : `${name} n'a pas encore gagné les 24 Heures au classement général.`,
    wins: "Années de victoire", none: "Aucune victoire au classement général pour l'instant.",
    winner: "Voiture victorieuse",
  },

  results: {
    notes: {
      2021: "Course disputée en août à cause de la crise sanitaire, devant environ 50 000 spectateurs seulement. Première édition de l'ère Hypercar.",
      2022: "Cinquième victoire de suite pour Toyota et premier podium pour Glickenhaus, devant 244 200 spectateurs.",
    },
  },

  teamResults: {
    toyota: [
      { y: 2021, pos: "Victoire", win: true, text: "Première édition de l'ère Hypercar : la GR010 n°7 (Conway, Kobayashi, López) gagne devant la n°8." },
      { y: 2022, pos: "Victoire", win: true, text: "La n°8 (Buemi, Hartley, Hirakawa) gagne devant la n°7 : cinquième succès de suite pour Toyota." },
    ],
    glickenhaus: [
      { y: 2021, pos: "4e", text: "Pour ses débuts, la n°708 termine quatrième et la n°709 cinquième, derrière les Toyota et l'Alpine." },
    ],
    alpine: [
      { y: 2021, pos: "3e", text: "Avant l'A424, l'Alpine A480 n°36 (Lapierre, Negrão, Vaxivière) monte sur le podium de la première édition Hypercar." },
    ],
  },

  day: {
    title: "24 heures en une page : vivez les 24 Heures du Mans heure par heure",
    desc: "Faites défiler la page et vivez une course de 24 heures : départ, coucher de soleil, nuit, lever du jour et drapeau à damier.",
    eyebrow: "Samedi 16 h → dimanche 16 h", h1: ["24 heures", "en une page"],
    lead: "Faites défiler la page : le ciel change, la nuit tombe, les phares s'allument… Voici comment se déroule une course de 24 heures.",
    scroll: "Faites défiler",
    steps: [
      ["16:00", "Le départ", "Le drapeau tricolore s'abaisse et plus de 60 voitures s'élancent. Les pilotes savent qu'il est inutile de tout risquer dans le premier tour : la course sera très longue."],
      ["17:00", "Les premiers arrêts", "Après une quarantaine de minutes, les hypercars rentrent aux stands pour refaire le plein d'énergie. La stratégie commence."],
      ["19:00", "Le trafic", "Les hypercars dépassent sans arrêt les LMP2 et les LMGT3. Chaque dépassement dans les Hunaudières se joue à plus de 100 km/h d'écart."],
      ["21:00", "Les premiers changements de pilote", "Les premiers pilotes ont souvent fait un double relais. Ils laissent le volant à leurs coéquipiers et vont manger, se faire masser et dormir un peu."],
      ["22:00", "Le coucher de soleil", "Le soleil disparaît derrière les arbres de la forêt. La lumière rasante éblouit les pilotes dans certains virages."],
      ["23:00", "La nuit tombe", "Les phares s'allument. Les voyants de position deviennent indispensables pour savoir qui est en tête dans chaque catégorie."],
      ["01:00", "Le cœur de la nuit", "C'est souvent la nuit que la course bascule : la fraîcheur rend la piste plus rapide, mais la fatigue et l'obscurité provoquent des erreurs."],
      ["03:00", "Les heures difficiles", "Les mécaniciens réparent les voitures accidentées le plus vite possible. Au camping, la fête continue autour des feux de camp."],
      ["05:30", "Le lever du jour", "Le ciel s'éclaircit au-dessus du circuit. Les pilotes retrouvent leurs repères : c'est un moment très attendu après la nuit."],
      ["09:00", "Le matin", "Les écarts sont parfois de plusieurs tours. Les équipes en tête gèrent, celles qui sont derrière prennent des risques."],
      ["12:00", "Le dernier tiers", "Les freins, les boîtes de vitesses et les moteurs sont mis à rude épreuve. Une panne à ce moment peut ruiner 20 heures d'efforts."],
      ["15:00", "La dernière heure", "Toute l'équipe retient son souffle. On se rappelle de 2016, quand la Toyota en tête est tombée en panne dans le dernier tour."],
      ["16:00", "Le drapeau à damier", "Après 24 heures et plus de 5 000 km, le vainqueur franchit la ligne. Le public envahit la piste pour assister au podium."],
    ],
    end: "Revivre les vainqueurs",
  },
};
