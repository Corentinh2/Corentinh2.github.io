// English texts: statistics, team history, 24 hours on one page (December 2026)
export default {
  nav: { stats: "Statistics", day: "24 hours on one page" },
  explore: [
    ["Statistiques.html", "📈", "Statistics", "A century of racing in charts: wins, distances, speeds, nationalities."],
    ["Course24h.html", "🌗", "24 hours on one page", "Live the race hour by hour, from the start to the chequered flag."],
  ],
  countries: { GBR: "United Kingdom", FRA: "France", ITA: "Italy", DEU: "Germany", USA: "United States", BEL: "Belgium", DNK: "Denmark", JPN: "Japan", SUI: "Switzerland", NZL: "New Zealand", AUS: "Australia", AUT: "Austria", NLD: "Netherlands", ESP: "Spain", ARG: "Argentina", SWE: "Sweden", FIN: "Finland", CAN: "Canada", MEX: "Mexico", MON: "Monaco", POL: "Poland", CHN: "China" },

  stats: {
    title: "24 Hours of Le Mans statistics from 1923 to 2026 in charts",
    desc: "Wins by manufacturer, winners' distances and speeds, manufacturers by decade and drivers' nationalities: a century of the 24 Hours of Le Mans in interactive charts.",
    eyebrow: "1923 → 2026", h1: ["A century", "in numbers"],
    lead: "94 races, dozens of manufacturers and hundreds of drivers: the whole history of the race in interactive charts. Hover or tap the charts for details.",
    kpis: [["editions", "races held"], ["makes", "winning manufacturers"], ["drivers", "different winning drivers"], ["record", "km: distance record (2010)"]],
    racesTitle: "The manufacturers' race", racesLead: "Cumulative wins over the years. Click a name to show or hide it.",
    distTitle: "Ever further, ever faster", distLead: "Distance covered by the winner each year. Switch to speed mode to see their 24-hour average.",
    distBtn: "Distance (km)", speedBtn: "Average speed (km/h)",
    gaps: "No race in 1936 or from 1940 to 1948.",
    notes: [[1955, "Le Mans disaster"], [1971, "Porsche 917"], [1990, "Mulsanne chicanes"], [2010, "Record: 5,410 km"], [2024, "Rain and neutralisations"]],
    heatTitle: "Who won, and when?", heatLead: "Each manufacturer's wins by decade. The darker the cell, the more it dominated.",
    natTitle: "The winners' nationalities", natLead: "Number of wins by drivers from each country (a crew of three drivers counts three times).",
    method: "Sources: Wikipedia (list of winners and circuit length in each era). Distances are calculated from laps and track length: they are estimates, within a few kilometres. West Germany and reunified Germany are grouped together.",
    tipWins: "wins", tipLaps: "laps", unitKm: "km", unitKmh: "km/h",
  },

  history: {
    title: "At Le Mans since 1923", lead: (n, name) => n ? `${name} has ${n} overall win${n > 1 ? "s" : ""}. Each coloured dot is a win.` : `${name} has not won the 24 Hours overall yet.`,
    wins: "Winning years", none: "No overall win so far.",
    winner: "Winning car",
  },

  results: {
    notes: {
      2021: "Raced in August because of the health crisis, in front of only about 50,000 spectators. The first race of the Hypercar era.",
      2022: "Toyota's fifth win in a row and Glickenhaus's first podium, in front of 244,200 spectators.",
    },
  },

  teamResults: {
    toyota: [
      { y: 2021, pos: "Win", win: true, text: "The first race of the Hypercar era: the GR010 #7 (Conway, Kobayashi, López) wins ahead of #8." },
      { y: 2022, pos: "Win", win: true, text: "Car #8 (Buemi, Hartley, Hirakawa) wins ahead of #7: Toyota's fifth win in a row." },
    ],
    glickenhaus: [
      { y: 2021, pos: "4th", text: "On debut, #708 finishes fourth and #709 fifth, behind the Toyotas and the Alpine." },
    ],
    alpine: [
      { y: 2021, pos: "3rd", text: "Before the A424, the Alpine A480 #36 (Lapierre, Negrão, Vaxivière) reaches the podium of the first Hypercar race." },
    ],
  },

  day: {
    title: "24 hours on one page: live the 24 Hours of Le Mans hour by hour",
    desc: "Scroll the page and live a 24-hour race: the start, sunset, night, dawn and the chequered flag.",
    eyebrow: "Saturday 4 pm → Sunday 4 pm", h1: ["24 hours", "on one page"],
    lead: "Scroll down: the sky changes, night falls, headlights come on… This is how a 24-hour race unfolds.",
    scroll: "Scroll down",
    steps: [
      ["16:00", "The start", "The French flag drops and more than 60 cars set off. The drivers know there is no point risking everything on the first lap: the race will be very long."],
      ["17:00", "First pit stops", "After about forty minutes, the hypercars come in to refuel. The strategy begins."],
      ["19:00", "Traffic", "The hypercars constantly lap LMP2 and LMGT3 cars. Each pass on the Mulsanne Straight involves speed differences of over 100 km/h."],
      ["21:00", "First driver changes", "The first drivers have often done a double stint. They hand over to their team-mates, then eat, get a massage and sleep a little."],
      ["22:00", "Sunset", "The sun disappears behind the trees. The low light dazzles the drivers in some corners."],
      ["23:00", "Night falls", "Headlights come on. The position lights become essential to know who leads each class."],
      ["01:00", "Deep in the night", "The race is often decided at night: the cool air makes the track faster, but fatigue and darkness cause mistakes."],
      ["03:00", "The hard hours", "Mechanics repair damaged cars as fast as they can. At the campsites, the party carries on around the fires."],
      ["05:30", "Dawn", "The sky brightens over the circuit. The drivers get their bearings back: a much-awaited moment after the night."],
      ["09:00", "Morning", "Gaps are sometimes several laps. The leaders manage, those behind take risks."],
      ["12:00", "The final third", "Brakes, gearboxes and engines are pushed to the limit. A failure now can ruin 20 hours of effort."],
      ["15:00", "The last hour", "The whole team holds its breath. Everyone remembers 2016, when the leading Toyota broke down on the final lap."],
      ["16:00", "The chequered flag", "After 24 hours and more than 5,000 km, the winner crosses the line. The crowd floods the track for the podium."],
    ],
    end: "See the winners",
  },
};
