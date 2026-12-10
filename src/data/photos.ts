import dims from "./dims.json";

export type Photo = { src: string; alt: string; w: number; h: number };
export type Cat = "lake" | "fishing" | "hiking" | "stay";

const D = dims as unknown as Record<string, [number, number]>;
function p(folder: string, name: string, alt: string): Photo {
  const key = `${folder}/${name}`;
  const [w, h] = D[key] ?? [1200, 800];
  return { src: `/images/${key}.webp`, alt, w, h };
}
const g = (n: string, alt: string) => p("gallery", n, alt);

// ---------- every photo, once ----------
export const P = {
  g1: g("g1", "Golden sunset reflected in the still lake"),
  g2: g("g2", "Clouds mirrored in the lake below the mountains"),
  g3: g("g3", "A lone angler on the lake beneath snow-dusted peaks"),
  g4: g("g4", "Sunburst through the pines above a cottage on the lawn"),
  g5: g("g5", "A cottage among the pines beside the lake, seen from above"),
  g6: g("g6", "Thatched cottage in the pine forest"),
  g7: g("g7", "Morning mist lifting off the lake"),
  g8: g("g8", "Sunset over lakeside rocks and the Drakensberg"),
  g9: g("g9", "Lake reflections at golden hour"),
  g10: g("g10", "Sunset clouds over green valleys and the mountains"),
  fish01: g("fish01", "An angler smiling with a big rainbow trout, the lake behind him"),
  fish02: g("fish02", "A happy angler holding a fat rainbow trout beside the water"),
  fish03: g("fish03", "A lone angler in a boat on the lake beneath snow-covered peaks"),
  fish04: g("fish04", "A brown trout resting in clear shallows over river stones"),
  fish05: g("fish05", "An angler standing in a boat on the lake below green hills"),
  fish06: g("fish06", "A fly fisher in a float tube on still water, snow on the mountains behind"),
  fish07: g("fish07", "A guest holding a rainbow trout over the side of the boat"),
  fish08: g("fish08", "A lone boat on blue water beneath golden hills"),
  fish09: g("fish09", "A fly fisher wading the river in evening light"),
  fish10: g("fish10", "An angler casting from a boat in pink sunset light"),
  hike01: g("hike01", "A hiker resting on rocks above a green valley"),
  hike02: g("hike02", "A line of eland crossing a snow-covered slope"),
  hike03: g("hike03", "A hiker crossing a suspension footbridge below sandstone cliffs"),
  land01: g("land01", "Cloud reflections in the lake, reeds in the foreground"),
  land02: g("land02", "Golden mountains mirrored in clear water over smooth stones"),
  land03: g("land03", "Golden light on dark ridges under heavy cloud"),
  land04: g("land04", "A wide, still lake reflecting cloud and a pine-covered point"),
  stay01: g("stay01", "A cottage with a blue roof among trees, the lake glowing at dusk"),
  stay02: g("stay02", "A guest relaxing on a stone wall beneath a pine tree beside the cottage"),
  dd10: p("duckbay", "dd10", "Duckbay Cottage seen from the garden, with its covered patio, pines and the mountains beyond"),
  ot4: p("otter", "ot4", "Covered patio at Otter Cove with bistro chairs and sliding glass doors"),
  h9: p("hillside", "h9", "Wood-fired hot tub on the Hillside Cabin deck with the Drakensberg behind"),
  h7: p("hillside", "h7", "Timber deck at Hillside Cabin with table, chairs and braai"),
  bb4: p("bamboo", "bb4", "Steaming wood-fired hot tub on the Bamboo Cabin deck with mountains beyond"),
  bb1: p("bamboo", "bb1", "Two guests at a table on the Bamboo Cabin deck with the hot tub and mountain view"),
};

export const hatchery: Photo[] = [
  p("hatchery", "tt1", "Mist drifting over the water beside the pines"),
  p("hatchery", "tt2", "Checking a fish trap in the river"),
  p("hatchery", "tt3", "A young trout held in cupped hands"),
  p("hatchery", "tt4", "Earth ponds and the hatchery building"),
];

// ---------- home page decks (no houses or accommodation here) ----------
export const DECK_FISH = [P.fish06, P.fish08, P.fish10, P.fish07, P.fish05, P.fish09, P.fish01, P.fish02, P.fish04, P.g3];
export const DECK_HIKE = [P.hike03, P.hike01, P.hike02, P.g10, P.land03];
export const DECK_WORKSHOP = [P.g8, P.land02, P.g1, P.g9, P.land01, P.land04];

// ---------- gallery ----------
export type GalleryItem = Photo & { cat: Cat };
const c = (cat: Cat, ph: Photo): GalleryItem => ({ ...ph, cat });

export const CATS: { id: "all" | Cat; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "lake", label: "Lake and light" },
  { id: "fishing", label: "Fishing" },
  { id: "hiking", label: "Hiking and wildlife" },
  { id: "stay", label: "Cottages and grounds" },
];

// To add photos: upload the file to public/images/gallery/, then add one line here.
export const GALLERY: GalleryItem[] = [
  c("fishing", P.fish06),
  c("lake", P.g9),
  c("lake", P.g1),
  c("stay", P.dd10),
  c("hiking", P.hike03),
  c("fishing", P.g3),
  c("lake", P.land02),
  c("stay", P.bb4),
  c("fishing", P.fish10),
  c("hiking", P.hike01),
  c("lake", P.g8),
  c("fishing", P.fish07),
  c("stay", P.stay01),
  c("lake", P.g7),
  c("hiking", P.hike02),
  c("fishing", P.fish08),
  c("stay", P.h9),
  c("lake", P.g2),
  c("fishing", P.fish05),
  c("stay", P.g4),
  c("lake", P.g10),
  c("fishing", P.fish09),
  c("stay", P.ot4),
  c("lake", P.land01),
  c("fishing", P.fish01),
  c("stay", P.g5),
  c("hiking", P.land03),
  c("fishing", P.fish02),
  c("stay", P.bb1),
  c("lake", P.land04),
  c("fishing", P.fish04),
  c("stay", P.g6),
  c("stay", P.h7),
  c("stay", P.stay02),
];
