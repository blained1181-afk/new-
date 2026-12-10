import type { Metadata } from "next";
import Deck from "@/components/Deck";
import StoryDialog from "@/components/StoryDialog";
import { COTTAGES, rand } from "@/data/cottages";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Accommodation",
  description:
    "Five private cottages and cabins at Giants Cup Wilderness Reserve: Duckbay, Otter Cove, Lakeside, Hillside and Bamboo, with rates from 1 December 2026.",
};

const TAG: Record<string, string> = {
  duckbay: "By the reeds and the birds. The most private spot on the farm.",
  "otter-cove": "For two, alone in a pine glen beside the water.",
  lakeside: "Thatched and rustic, a short cast from the lake.",
  hillside: "Mountain views and your own wood-fired hot tub.",
  bamboo: "Total seclusion at the foot of Bamboo mountain.",
};

export default function AccommodationPage() {
  return (
    <>
      <section className="page-hero">
        <h1 className="rv">Five places to rest.</h1>
        <ul className="jump rv">
          {COTTAGES.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`}>{c.name}</a>
            </li>
          ))}
        </ul>
      </section>

      {COTTAGES.map((c, i) => (
        <section className={`unit ${i % 2 ? "flip tone-sand" : "tone-sage"}`} id={c.id} key={c.id}>
          <div className="rv">
            <Deck photos={c.slides} label={`Photos of ${c.name}`} />
          </div>
          <div className="copy rv">
            <h2>{c.name}</h2>
            <p className="line">{TAG[c.id]}</p>
            <p className="unit-price">
              <strong>{rand(c.price)}</strong> per night · sleeps {c.sleeps}
            </p>
            <ul className="chips" aria-label="Highlights">
              {c.facts.slice(1, 4).map(([k, v]) => (
                <li key={k}>{v}</li>
              ))}
            </ul>
            <div className="btn-row">
              <a className="btn btn-dark" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
                Book {c.name.split(" ")[0]}
              </a>
              <StoryDialog name={c.name} body={[c.lede, ...c.body]} facts={c.facts} />
            </div>
            <p className="note">The last 3 km is a primitive road. A high-clearance vehicle is strongly recommended.</p>
          </div>
        </section>
      ))}

      <p className="rates-note">Rates per unit, per night, {SITE.ratePeriod}.</p>
    </>
  );
}
