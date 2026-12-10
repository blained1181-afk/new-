import type { Metadata } from "next";
import Pic from "@/components/Pic";
import { hatchery, P } from "@/data/photos";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Trout Hatchery",
  description:
    "Giants Cup Hatchery breeds wild-spawn live angling trout from the Umzimkulu headwaters and supplies more than 90% of the live fish for angling in its area.",
};

export default function HatcheryPage() {
  return (
    <>
      <section className="banner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={P.g3.src} alt="" fetchPriority="high" />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-copy">
          <p className="kicker">GIANTS CUP TROUT HATCHERY</p>
          <h1>Live trout, bred from wild water.</h1>
          <p className="sub">Live angling trout from a wild gene pool that has existed in the Umzimkulu headwaters since 1922.</p>
        </div>
      </section>

      <section className="sec read tone-page">
        <div className="col rv">
            <p>
              Giants Cup Hatchery specialises in the production of live angling trout. With a breeding programme based on the wild gene pool that has existed in the Umzimkulu headwaters since 1922, the farm hatches out up to a million fish per year, and supplies angling fish throughout KwaZulu-Natal and the Eastern Cape Southern Drakensberg. The farm supplies more than 90% of the live fish for angling in its area of operation.
            </p>
            <p>
              As a by-product, the hatchery also produces a couple of tons per month of table products. All fish, except for cold-smoked products, are supplied fresh and vacuum packed for added shelf life. Table products include:
            </p>
          <ul className="chips">
            <li>Whole rounds</li>
            <li>Deboned rounds</li>
            <li>Fillets</li>
            <li>Hot oak-smoked</li>
            <li>Cold oak-smoked</li>
          </ul>
        </div>
      </section>

      <section className="polaroids rv" aria-label="Photos from the hatchery">
        {hatchery.map((p, i) => (
          <figure key={p.src} style={{ ["--r" as string]: `${[-2.2, 1.6, -1.2, 2][i]}deg` }}>
            <Pic p={p} />
            <figcaption>{p.alt}</figcaption>
          </figure>
        ))}
      </section>

      <section className="sec read tone-sand">
        <div className="col rv">
          <h2>Why wild-spawn trout?</h2>
            <p>
              Giants Cup Hatchery&trade; is the only facility in Southern Africa that specialises in producing stocking trout specifically for angling. It all began in 1987, when we trapped wild fish from the Umzimkulwana for raising in the hatchery.
            </p>
            <p>
              As the fish grew, each time they were graded, the fastest-growing 1% were selected out and raised separately. Two years later, at sexual maturity, these fish were crossed back to the wild fish. Their progeny, once again raised in the hatchery, were selected for speedy growth. The best of these fish, in terms of size and configuration (basal muscle, strong fins, broad tail and so on), become part of the breeding programme.
            </p>
        </div>
      </section>

      <section className="sec read tone-page">
        <div className="col rv">
            <p>
              Every winter, the wild fish are trapped in the Umzimkulwana river just above the Giants Cup Lake. The wild hens are fertilised with &ldquo;selected&rdquo; cock fish, and the wild cock fish are used to fertilise the &ldquo;selected&rdquo; hens. Every generation, thus, has one wild parent and one parent from the hatchery&rsquo;s selected stock, which in turn had one wild and one selected parent.
            </p>
            <p>
              By breeding back to the wild population every generation, we ensure that the genetic selection that has taken place over more than 100 generations of natural spawning in the Umzimkulwana river is retained. Coupled with this, crossing with the selected, biggest, fastest-growing fish in the hatchery combines the genetic potential for attaining huge size (such as is present in Kamloops, Shasta and Clarkii lewisi strains) with all the subtle behavioural and physical attributes of a truly wild population.
            </p>
        </div>
      </section>

      <section className="sec read tone-sage">
        <div className="col rv">
            <p>
              This results in a crop of trout that combine the characteristics that have favoured survival in our climate with the genetic potential for exceptional growth. Their physical characteristics and the lack of generations of hatchery conditioning make them a superb angling fish. By holding the fish at low carrying densities, in earth ponds, the stress factors present in most hatchery populations are avoided. This results in a live stocking fish of exceptional quality, with all its fins intact.
            </p>
          <p className="pull">There is no finer stocking trout available anywhere.</p>
          <h2>Fish sales</h2>
            <p>
              For live stocking fish or table products, call or message us.
            </p>
          <p className="contact-line">
            <a href={`tel:${SITE.fishPhoneTel}`}>{SITE.fishPhoneDisplay}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
