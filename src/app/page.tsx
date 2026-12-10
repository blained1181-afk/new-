import Link from "next/link";
import Pic from "@/components/Pic";
import { InstagramIcon, WhatsAppIcon } from "@/components/Icons";
import { P } from "@/data/photos";
import { INSTAGRAM_POSTS, SITE } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* hero */}
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-img" src={P.fish08.src} alt="" fetchPriority="high" />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-copy">
          <p className="kicker">WORLD HERITAGE SITE • SOUTHERN DRAKENSBERG • UNDERBERG • SOUTH AFRICA</p>
          <h1>
            Discover Your Wilderness. <em>Connect with Nature.</em>
          </h1>
          <div className="btn-row">
            <a className="btn btn-light" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
              Book a night
            </a>
            <Link className="btn btn-outline" href="/accommodation">
              See where you’ll stay
            </Link>
          </div>
        </div>
        <a className="cue" href="#welcome" aria-label="Scroll down">
          <i />
        </a>
      </section>

      {/* welcome */}
      <section className="sec welcome" id="welcome">
        <p className="statement rv">
          At Giants Cup, we believe in the thrill of the great outdoors, whether it’s casting a line in pristine
          waters, hiking through breathtaking landscapes, or simply immersing yourself in the serene beauty of the
          natural world. Our passion for outdoor adventure runs deep, and we’re here to help you experience it all.
        </p>
        <p className="after rv">
          From fly fishing in crystal-clear rivers to exploring hidden trails, Giants Cup is your gateway to nature’s
          wonders. Embrace the adventure, make memories, and connect with the wild.
        </p>
      </section>

      {/* stay */}
      <section className="chapter tone-sage" id="stay">
        <div className="collage rv">
          <Pic p={P.land02} className="a" />
          <Pic p={P.g7} className="b" />
        </div>
        <div className="copy rv">
          <h2>Stay</h2>
          <p className="line">Five private places beside the water.</p>
          <p className="from">
            From <strong>R2&nbsp;500</strong> per night
          </p>
          <div className="btn-row">
            <Link className="btn btn-dark" href="/accommodation">
              Explore the accommodation
            </Link>
            <a className="btn btn-ghost" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
              Book a night
            </a>
          </div>
        </div>
      </section>

      {/* angling */}
      <section className="chapter flip tone-sand" id="angling">
        <div className="collage rv">
          <Pic p={P.fish06} className="a" />
          <Pic p={P.fish07} className="b" />
        </div>
        <div className="copy rv">
          <h2>Angling</h2>
          <p className="line">Fly fishing on still water.</p>
          <dl className="prices">
            <div><dt>Day rod ticket <small>incl. VAT</small></dt><dd>R230</dd></div>
            <div><dt>Boat, full day <small>incl. VAT</small></dt><dd>R180</dd></div>
            <div><dt>Boat, half day</dt><dd>R90</dd></div>
            <div><dt>Boat, short session</dt><dd>R50</dd></div>
          </dl>
          <p className="note">
            Fly angling only. Pre-book your rod ticket. Maximum six anglers. Rods and boats are charged as booked.
          </p>
          <a className="btn btn-dark" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Book a rod
          </a>
        </div>
      </section>

      {/* hiking */}
      <section className="chapter tone-page" id="hiking">
        <div className="collage rv">
          <Pic p={P.hike02} className="a" />
          <Pic p={P.hike03} className="b" />
        </div>
        <div className="copy rv">
          <h2>Hiking</h2>
          <p className="line">Open valleys beside a World Heritage Site.</p>
          <dl className="prices">
            <div><dt>KZN Wildlife permit <small>per person, per day</small></dt><dd>R80</dd></div>
          </dl>
        </div>
      </section>

      {/* workshops */}
      <section className="chapter flip tone-sage" id="workshops">
        <div className="collage rv">
          <Pic p={P.g8} className="a" />
          <Pic p={P.g10} className="b" />
        </div>
        <div className="copy rv">
          <h2>Photographic workshops</h2>
          <p className="line">Three hours in the best light on the farm.</p>
          <dl className="prices">
            <div><dt>3 hours <small>per person</small></dt><dd>R1&nbsp;000</dd></div>
          </dl>
          <p className="note">Pre-booking is essential, subject to availability.</p>
          <a className="btn btn-dark" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Book a workshop
          </a>
        </div>
      </section>

      {/* instagram */}
      <section className="sec ig">
        <div className="ig-head rv">
          <h2>Recently, on the reserve</h2>
          <a className="btn btn-ghost" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon size={18} /> @giantscupwilderness
          </a>
        </div>
        <ul className="ig-row rv">
          {INSTAGRAM_POSTS.map((id) => (
            <li key={id} className="ig-tile">
              <iframe
                src={`https://www.instagram.com/p/${id}/embed/`}
                title={`Instagram post ${id} from Giants Cup Wilderness Reserve`}
                loading="lazy"
                scrolling="no"
                tabIndex={-1}
              />
              <a className="ig-hit" href={`https://www.instagram.com/p/${id}/`} target="_blank" rel="noopener noreferrer">
                <span className="sr-only">Open this post on Instagram</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* book */}
      <section className="finale">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={P.g9.src} alt="" loading="lazy" />
        <div className="finale-scrim" aria-hidden="true" />
        <div className="finale-copy rv">
          <h2>The lake is waiting.</h2>
          <a className="btn btn-light btn-xl" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
            Book a night
          </a>
          <p className="links">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {SITE.phoneDisplay}</a>
            <Link href="/trout-hatchery">Trout hatchery</Link>
            <Link href="/gallery">Gallery</Link>
          </p>
        </div>
      </section>
    </>
  );
}
