export type Trek = {
  id: string;
  name: string;
  region: string;
  days: number;
  distanceKm: number;
  maxAltitude: number;
  level: "Moderate" | "Demanding" | "Hard";
  priceEur: number;
  summary: string;
};

export const TREKS: Trek[] = [
  {
    id: "toubkal",
    name: "Toubkal summit",
    region: "Imlil, High Atlas",
    days: 3,
    distanceKm: 36,
    maxAltitude: 4167,
    level: "Demanding",
    priceEur: 390,
    summary: "North Africa's highest peak, with a night at the refuge and a sunrise start for the summit.",
  },
  {
    id: "mgoun",
    name: "M'Goun traverse",
    region: "Aït Bouguemez, Central Atlas",
    days: 6,
    distanceKm: 92,
    maxAltitude: 4071,
    level: "Hard",
    priceEur: 780,
    summary: "A long ridge walk above red gorges, camping with a mule team and sleeping in village guesthouses.",
  },
  {
    id: "siroua",
    name: "Siroua volcano loop",
    region: "Taliouine, Anti-Atlas",
    days: 5,
    distanceKm: 70,
    maxAltitude: 3305,
    level: "Moderate",
    priceEur: 620,
    summary: "Saffron country and shepherd villages around an old volcano, on quiet trails with few other walkers.",
  },
  {
    id: "imlil",
    name: "Imlil valleys",
    region: "Imlil, High Atlas",
    days: 2,
    distanceKm: 24,
    maxAltitude: 2600,
    level: "Moderate",
    priceEur: 190,
    summary: "Walnut terraces, two passes and a night with a family in Aroumd. A good first taste of the Atlas.",
  },
];

/** Waypoints of the Toubkal trek, used for the elevation profile in the hero. */
export const TOUBKAL_PROFILE = [
  { km: 0, alt: 1740, name: "Imlil", day: 1, note: "Meet your guide and load the mules" },
  { km: 3, alt: 1900, name: "Aroumd", day: 1, note: "Mint tea above the walnut terraces" },
  { km: 8, alt: 2310, name: "Sidi Chamharouch", day: 1, note: "Shrine and lunch by the river" },
  { km: 13, alt: 3207, name: "Toubkal refuge", day: 1, note: "Dinner and an early night" },
  { km: 18, alt: 4167, name: "Toubkal summit", day: 2, note: "Summit at sunrise, around 7:00" },
  { km: 23, alt: 3207, name: "Toubkal refuge", day: 2, note: "Rest the legs, second night" },
  { km: 36, alt: 1740, name: "Imlil", day: 3, note: "Lunch in Imlil and transfer to Marrakech" },
];
