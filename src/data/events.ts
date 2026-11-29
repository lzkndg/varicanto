export interface Event {
  date: string; // e.g. "16. Aug. 2026"
  time: string;
  title: string;
  place: string;
}

export const upcomingEvents: Event[] = [
  {
    date: "Sonntag, 13. Dezember 2026",
    time: "14:30",
    title: "Vaduzer Weihnachtsmarkt",
    place: "Peter-Kaiser-Platz, Vaduz"
  },
  {
    date: "Samstag, 17. April 2027",
    time: "14:30 Uhr",
    title: "Auftritt im LAK",
    place: "St. Florin, Vaduz"
  },
  {
    date: "Samstag, 24. April 2027",
    time: "19:30 Uhr",
    title: "Konzert",
    place: "Vaduzersaal, Vaduz"
  }
];

export const pastEvents: Event[] = [
  {
    date: "Samstag, 14. November 2026",
    time: "14:30 Uhr",
    title: "Auftritt im LAK",
    place: "St. Florin, Vaduz"
  },
  {
    date: "Sonntag, 29. März 2026",
    time: "14:30 Uhr",
    title: "Auftritt im LAK",
    place: "St. Florin, Vaduz"
  },
  {
    date: "Sonntag, 14. Dezember 2025",
    time: "17:00 Uhr",
    title: "Herbstkonzert Varicanto und Joyces",
    place: "Katholische Kirche, Widnau"
  },
  {
    date: "Sonntag, 16. November 2025",
    time: "17:00 Uhr",
    title: "Herbstkonzert Varicanto und Joyces",
    place: "Ballenlager, Vaduz"
  }

];
