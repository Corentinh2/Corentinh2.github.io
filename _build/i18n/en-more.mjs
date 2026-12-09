// English texts: all winners, richer quiz, "one year, one winner" picker, other classes
export default {
  nav: { winners: "All winners", classes: "LMP2 and LMGT3" },
  explore: [
    ["Vainqueurs.html", "🏆", "All winners", "All 94 races, filterable by manufacturer, country, driver or decade."],
    ["Categories.html", "🏎️", "LMP2 and LMGT3", "The two other classes and their recent winners."],
  ],
  winners: {
    title: "All winners of the 24 Hours of Le Mans from 1923 to 2026",
    desc: "The complete list of 24 Hours of Le Mans winners, searchable and filterable by manufacturer, country, driver or decade, with the most successful drivers.",
    eyebrow: "1923 → 2026", h1: ["All the", "winners"],
    lead: "All 94 races in one table. Search for a driver, filter by manufacturer, country or decade, and click a name to see all their wins.",
    search: "Search a driver, a car…", allMakes: "All manufacturers", allCountries: "All countries", allDecades: "All decades",
    reset: "Clear filters", count: n => `${n} race${n > 1 ? "s" : ""}`, none: "No race matches these filters.",
    cols: ["Year", "Manufacturer", "Car", "Drivers", "Laps", "Distance"],
    topTitle: "The most successful drivers", topLead: "Drivers with at least three overall wins. Click a name to filter the table.",
    wins: n => `${n} wins`, note: "Distances calculated from laps and track length in each era (estimates within a few kilometres).",
  },
  quiz: {
    levels: [["easy", "Easy", "Questions from the site"], ["medium", "Medium", "A bit more history"], ["expert", "Expert", "A century of winners"]],
    level: "Level",
    tWinner: y => `Which manufacturer won the 24 Hours of Le Mans in ${y}?`,
    tYear: (m, d) => `In which year did ${d} win the 24 Hours with ${m}?`,
    tCount: m => `How many overall wins does ${m} have?`,
    tCountry: (d, y) => `Which country is ${d}, winner in ${y}, from?`,
    wWinner: (y, m, car) => `In ${y}, ${m} won with the ${car}.`,
    wYear: (y, car) => `It was in ${y}, driving the ${car}.`,
    wCount: (m, n, years) => `${m} has ${n} wins (${years}).`, // only asked for manufacturers with at least 2 wins
    wCountry: (d, c) => `${d} is from: ${c}.`,
  },
  picker: {
    eyebrow: "One year, one winner", title: "Pick a year", lead: "Drag the slider or use the arrows to see the winner of each race.",
    prev: "Previous year", next: "Next year", laps: "laps", noRace: "No race that year",
  },
  classes: {
    title: "LMP2 and LMGT3: the other classes of the 24 Hours of Le Mans",
    desc: "The LMP2 and LMGT3 classes (and GTE before 2024): cars, rules and winners from 2021 to 2026.",
    eyebrow: "On track with the hypercars", h1: ["LMP2", "and LMGT3"],
    lead: "Hypercars fight for the overall win, but almost half the field races in two other classes, each with its own classification and podium.",
    lmp2: ["LMP2", "Private prototypes", "Every entrant uses the same chassis, the Oreca 07, and the same Gibson V8 engine: the team and drivers make the difference. Crews mix professional and amateur drivers, making it a very open class. A few seconds a lap slower than the hypercars, LMP2 cars are sometimes very close to them."],
    gt: ["LMGT3", "Production-based cars", "Since 2024 the GT class uses cars derived from road models, built to GT3 rules. Many brands take part, among them Ferrari, Porsche, Aston Martin, Corvette, BMW, Ford, Lexus and McLaren. Before 2024 the class was called GTE, split into GTE Pro (professional drivers) and GTE Am (amateurs)."],
    winnersTitle: "Class winners since 2021", cols: ["Year", "Class", "Team", "Car and drivers"],
    gteNote: "In 2021 and 2022 the GT class was split into GTE Pro and GTE Am. In 2023 only GTE Am was still raced.",
  },
};
