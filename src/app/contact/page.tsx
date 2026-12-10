import type { Metadata } from "next";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Giants Cup Wilderness Reserve at Goschen Farm, Drakensberg Gardens Road, Underberg. Phone, WhatsApp, email and directions.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero small">
        <h1 className="rv">Come and find us</h1>
        <address className="addr rv">
          <strong>Goschen Farm</strong>, Drakensberg Gardens Road, Underberg, Southern Drakensberg
        </address>
      </section>

      <section className="sec contact-grid tone-sage">
        <div className="rv">
          <ul className="contact-list">
              <li>
                <span className="ico"><WhatsAppIcon /></span>
                <div><b>WhatsApp (quickest)</b><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">{SITE.phoneDisplay}</a></div>
              </li>
              <li>
                <span className="ico"><PhoneIcon /></span>
                <div><b>Call</b><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></div>
              </li>
              <li>
                <span className="ico"><MailIcon /></span>
                <div><b>Email</b><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
              </li>
              <li>
                <span className="ico"><PhoneIcon /></span>
                <div><b>Fish sales</b><a href={`tel:${SITE.fishPhoneTel}`}>{SITE.fishPhoneDisplay}</a></div>
              </li>
            </ul>
          <a className="btn btn-dark" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
            Book a night
          </a>
        </div>
        <div className="map rv">
          <iframe
            src={SITE.mapsEmbed}
            title="Map showing Giants Cup Wilderness Reserve at Goschen Farm"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="btn btn-ghost" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
        </div>
      </section>

      <section className="sec read tone-page">
        <div className="col rv">
          <h2>Getting there</h2>
          <ol className="route">
              <li>Take the N3 Johannesburg/Durban. At Howick (Howick South), turn onto the R617 (local route 99) and follow it through Bulwer to Underberg.</li>
              <li>Go past the Underberg Hotel on your left. About 3 km out of town you will see a bridge over the Umzimkulu river.</li>
              <li>Before the bridge, turn right onto the Drakensberg Gardens Resorts road and follow it for exactly 11 kilometres.</li>
              <li>At the 11 km mark you will see a small green sign reading GOSCHEN. Turn onto the Goschen servitude and follow the track to the gate in the electric fence.</li>
              <li>Pass through the gate, making sure it is closed behind you, and follow the track through the pines to the farmhouse.</li>
            </ol>
        </div>
      </section>

      <section className="sec read tone-sand">
        <div className="col rv">
          <h2>Drive with care</h2>
          <p>The R617 passes through tribal trust land and there is often livestock in the road. The last half kilometre along the farm servitude is rough and not suitable for ultra-low sports vehicles; for the final 3 km a high-clearance vehicle is strongly recommended.</p>
          <h2>Booking safely</h2>
          <p>
            Giants Cup will never contact guests from unfamiliar email addresses or phone numbers. If anything about a message or payment request seems suspicious, please check with us directly on {SITE.phoneDisplay} or{" "} {SITE.email} before you pay.
          </p>
        </div>
      </section>
    </>
  );
}
