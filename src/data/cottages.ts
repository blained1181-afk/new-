import { bamboo, duckbay, hillside, lakeside, otter, type Slide } from "./images";

export type Cottage = {
  id: string;
  name: string;
  sleeps: number;
  price: number;
  lede: string;
  body: string[];
  facts: [string, string][];
  slides: Slide[];
};

const hotTubStory =
  "Spend a lazy afternoon on the daybed with the Drakensberg spread out in front of you, take your morning coffee at the window, and slip into the wood-fired hot tub in the evening with a glass of wine. A homely meal in the cosy kitchen finishes the day.";

export const COTTAGES: Cottage[] = [
  {
    id: "duckbay",
    name: "Duckbay Cottage",
    sleeps: 4,
    price: 4500,
    lede: "The premium position on the farm, on the edge of a pine glade up near the estuary and the reed-beds. Very private, and a birder's paradise.",
    body: [
      "Duckbay sits at the top end of the lake, closer than any other unit to the Umzimkulwana river, the estuary and the wetlands. Reeds, water and open sky are right outside, and the only neighbours are the birds.",
      "Inside, sage-green walls and crisp white linen keep things calm, with Drakensberg sunsets framed above the beds. The main bedroom opens onto a freestanding oval bath and a glass walk-in shower with a window over the green hills. The second bedroom has its own en-suite shower. Both king beds can be separated into singles on request.",
      "The open-plan living space has a black fireplace, a deep corner sofa with mustard cushions and a long table for shared meals, next to a fully equipped kitchen. Outside there is a patio and a braai.",
    ],
    facts: [
      ["Sleeps", "4 people"],
      ["Bedrooms", "Two, both en-suite"],
      ["Main bathroom", "Freestanding bath and shower"],
      ["Second bathroom", "Shower"],
      ["Living", "Open-plan lounge with fireplace and fully appointed kitchen"],
      ["Outside", "Patio and braai"],
    ],
    slides: duckbay,
  },
  {
    id: "otter-cove",
    name: "Otter Cove Cottage",
    sleeps: 2,
    price: 2500,
    lede: "Spacious, luxurious and very private: a cottage for two on its own in a pine glen, close to the water's edge.",
    body: [
      "Otter Cove is built around its bedroom. A generous bed with a pale-green wool throw, a freestanding bath and a glass shower share one light, open space, with soft grey walls, pale timber floors and sunset landscapes keeping everything quiet.",
      "Beyond it, an open-plan lounge and kitchen look out through wide sliding doors to the pines. There is a fireplace for cool evenings, a dining table by the window, and a covered patio with a braai for long afternoons.",
    ],
    facts: [
      ["Sleeps", "2 people"],
      ["Bedroom", "One, en-suite"],
      ["Bathroom", "Freestanding bath and shower"],
      ["Living", "Lounge with fireplace and fully appointed kitchen"],
      ["Outside", "Patio and braai"],
    ],
    slides: otter,
  },
  {
    id: "lakeside",
    name: "Lakeside Cottage",
    sleeps: 4,
    price: 3800,
    lede: "Our more rustic, less private unit, with a quaint charm all its own. A thatched cottage in the pines, a short cast from the lake.",
    body: [
      "Lakeside feels like an old farm cottage. Thatch and pole beams overhead, terracotta floors underfoot and woven wicker sofas around a black fireplace. A mounted trout on the wall nods to the water outside.",
      "The main bedroom has a timber headboard, white linen and an en-suite with a corner jacuzzi bath. The second bedroom has two iron-framed beds and its own en-suite shower with a pebble floor.",
      "The open-plan lounge and kitchen make an easy base for a family or two couples, with a patio and braai outside.",
    ],
    facts: [
      ["Sleeps", "4 people"],
      ["Bedrooms", "Two, both en-suite"],
      ["Main bathroom", "Jacuzzi bath"],
      ["Second bedroom", "Two beds, en-suite shower"],
      ["Living", "Open-plan lounge with fireplace and fully appointed kitchen"],
      ["Outside", "Patio and braai"],
    ],
    slides: lakeside,
  },
  {
    id: "hillside",
    name: "Hillside Cabin",
    sleeps: 2,
    price: 2500,
    lede: "Perched on the hillside with sweeping views of the surrounding mountains: a luxurious two-sleeper retreat for peace, privacy and romance.",
    body: [
      "Large windows frame the scenery, and the secluded setting lets you truly switch off and reconnect with nature. Raw plastered walls, black beams and a polished concrete floor are softened by pale timber shelves, a wood-burning stove and a daybed window seat.",
      hotTubStory,
      "Sliding glass doors open onto a timber deck with a table, chairs and a gas braai. The bathroom has a walk-in shower and a sunny yellow basin, with a window onto the hillside.",
    ],
    facts: [
      ["Sleeps", "2 people"],
      ["Layout", "Open-plan cabin with kitchen and wood-burning stove"],
      ["Bathroom", "Walk-in shower"],
      ["Hot tub", "Private, wood-fired"],
      ["Outside", "Deck with gas braai"],
    ],
    slides: hillside,
  },
  {
    id: "bamboo",
    name: "Bamboo Cabin",
    sleeps: 2,
    price: 2500,
    lede: "Set at the base of Bamboo mountain: a luxurious and completely private two-sleeper retreat designed for romance and total seclusion.",
    body: [
      "Wake to panoramic mountain views, unwind in your private hot tub and listen to the sounds of nature all around you. A pine-lined ceiling, warm ochre plaster and timber shelves give the cabin a golden glow, even on a grey day.",
      hotTubStory,
      "The deck has a table for two, a gas braai and the hot tub at its edge, looking straight out to the Drakensberg. Inside, a long window desk with stools and a walk-in shower with a window onto the hillside complete the picture.",
    ],
    facts: [
      ["Sleeps", "2 people"],
      ["Layout", "Open-plan cabin with kitchen"],
      ["Bathroom", "Walk-in shower"],
      ["Hot tub", "Private, wood-fired"],
      ["Outside", "Deck with gas braai"],
    ],
    slides: bamboo,
  },
];

export function rand(n: number) {
  return `R${n.toLocaleString("en-ZA").replace(/\s| /g, "\u00a0")}`;
}
