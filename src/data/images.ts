import dims from "./dims.json";

export type Slide = { src: string; alt: string; w: number; h: number };

const D = dims as unknown as Record<string, [number, number]>;

function s(folder: string, name: string, alt: string): Slide {
  const key = `${folder}/${name}`;
  const [w, h] = D[key] ?? [1200, 800];
  return { src: `/images/${key}.webp`, alt, w, h };
}

export const duckbay: Slide[] = [
  s("duckbay", "dd10", "Duckbay Cottage seen from the garden, with its covered patio, pines and the mountains beyond"),
  s("duckbay", "dd9", "Spacious open-plan living area with a black fireplace, corner sofa and kitchen"),
  s("duckbay", "dd3", "King bed dressed in white linen with botanical cushions and a lake sunset print"),
  s("duckbay", "dd1", "Main bedroom with a sage-green throw and the freestanding bath beyond"),
  s("duckbay", "dd2", "Freestanding oval bath beneath a mountain sunset print, with a glass shower alongside"),
  s("duckbay", "dd4", "En-suite with freestanding bath, wooden stool and green hills through the shower glass"),
  s("duckbay", "dd6", "Second bedroom with two single beds and a Drakensberg landscape print"),
  s("duckbay", "dd5", "Second bathroom with a walk-in glass shower"),
  s("duckbay", "dd7", "Kitchen, dining table and lounge in the open-plan living space"),
  s("duckbay", "dd8", "Lounge with fireplace, stacked logs and yellow cushions"),
];

export const otter: Slide[] = [
  s("otter", "ot4", "Covered patio at Otter Cove with bistro chairs and sliding glass doors"),
  s("otter", "ot3", "Open-plan kitchen and lounge seen through the sliding doors"),
  s("otter", "ot5", "Lounge with fireplace flue, sofa and dining table opening onto the garden"),
  s("otter", "ot7", "Bed with a pale-green wool throw, the bath area beyond"),
  s("otter", "ot1", "Bedroom flowing into a freestanding bath and glass shower"),
  s("otter", "ot2", "Freestanding bath, stone vanity and glass shower beneath a sunset print"),
  s("otter", "ot6", "Kitchen counter, dining table and lounge with pines outside"),
];

export const lakeside: Slide[] = [
  s("lakeside", "ls7", "Thatched lounge with wicker sofas, terracotta floors and a black fireplace"),
  s("lakeside", "ls1", "Main bedroom beneath the thatch with a timber headboard"),
  s("lakeside", "ls6", "Queen bed with botanical cushions and rolled towels"),
  s("lakeside", "ls4", "En-suite with a corner jacuzzi bath"),
  s("lakeside", "ls3", "Second bedroom with two iron-framed beds and exposed poles overhead"),
  s("lakeside", "ls8", "Second bathroom with a pebble-floored glass shower"),
  s("lakeside", "ls2", "Lounge looking toward the kitchen, with a mounted trout on the wall"),
  s("lakeside", "ls5", "Living area with a doorway through to the bedroom"),
];

export const hillside: Slide[] = [
  s("hillside", "h9", "Wood-fired hot tub on the deck with the Drakensberg behind"),
  s("hillside", "h1", "Bed facing sliding glass doors that open onto the timber deck"),
  s("hillside", "h2", "Open-plan cabin with wood stove, kitchen and bed under black beams"),
  s("hillside", "h4", "Window desk with stools and a daybed window seat over the valley"),
  s("hillside", "h7", "Timber deck with table, chairs and braai"),
  s("hillside", "h8", "Bed, kitchen and window seat beneath exposed beams"),
  s("hillside", "h3", "Kitchen seen through the window hatch, with a yellow cushion on the window seat"),
  s("hillside", "h5", "Walk-in shower with a window onto the hillside"),
  s("hillside", "h6", "Basin with a yellow bowl and a window onto the grass"),
];

export const bamboo: Slide[] = [
  s("bamboo", "bb4", "Steaming wood-fired hot tub on the deck with mountains beyond"),
  s("bamboo", "bb1", "Two guests at a table on the deck with the hot tub and mountain view"),
  s("bamboo", "bb3", "Bed beneath a pine ceiling with sliding glass doors to the deck"),
  s("bamboo", "bb10", "Bed facing sliding doors and the valley outside"),
  s("bamboo", "bb6", "Window desk with stools looking over the valley, wood stove beside it"),
  s("bamboo", "bb2", "Kitchen, window seat and desk in warm timber and plaster"),
  s("bamboo", "bb5", "Kitchen shelves and the bed beyond"),
  s("bamboo", "bb9", "Bed against a warm ochre wall with shelves above"),
  s("bamboo", "bb7", "Basin and round mirror beside a window onto the field"),
  s("bamboo", "bb8", "Walk-in shower with a window onto the hillside"),
];

export const gallery: Slide[] = [
  s("gallery", "g1", "Golden sunset reflected in the still lake"),
  s("gallery", "g2", "Clouds mirrored in the lake below the mountains"),
  s("gallery", "g3", "A lone angler on the lake beneath snow-dusted peaks"),
  s("gallery", "g4", "Sunburst through the pines above a cottage on the lawn"),
  s("gallery", "g5", "A cottage among the pines beside the lake, seen from above"),
  s("gallery", "g6", "Thatched cottage in the pine forest"),
  s("gallery", "g7", "Morning mist lifting off the lake"),
  s("gallery", "g8", "Sunset over lakeside rocks and the Drakensberg"),
  s("gallery", "g9", "Lake reflections at golden hour"),
  s("gallery", "g10", "Sunset clouds over green valleys and the mountains"),
];

export const hatchery: Slide[] = [
  s("hatchery", "tt1", "Mist drifting over the water beside the pines"),
  s("hatchery", "tt2", "Checking a fish trap in the river"),
  s("hatchery", "tt3", "A young trout held in cupped hands"),
  s("hatchery", "tt4", "Earth ponds and the hatchery building"),
];

// Selections for the home page activity carousels
const G = Object.fromEntries(gallery.map((g) => [g.src.split("/").pop()!.replace(".webp", ""), g]));

export const homeStay: Slide[] = [duckbay[0], hillside[0], bamboo[0], lakeside[0], otter[0]];
export const homeAngling: Slide[] = [G.g3, G.g7, G.g2, G.g9];
export const homeHiking: Slide[] = [G.g10, G.g8, G.g5, G.g4];
export const homeWorkshops: Slide[] = [G.g1, G.g8, G.g10, G.g9];
export const heroImage: Slide = G.g9;
export const logo = { src: "/images/brand/logo-clear.png", w: 504, h: 344 };
