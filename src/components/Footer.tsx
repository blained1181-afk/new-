import Link from "next/link";
import { NAV, SITE } from "@/data/site";
import { logo } from "@/data/images";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.src} width={logo.w} height={logo.h} alt="Giants Cup Wilderness Reserve" loading="lazy" />
          <p>
            A wild-trout fishery and quiet cottages in the Southern Drakensberg, beside the
            uKhahlamba Drakensberg World Heritage Site.
          </p>
        </div>

        <div>
          <h2 className="footer-title">Visit</h2>
          <ul className="footer-list">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
            <li>
              <a href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
                Book a night
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Get in touch</h2>
          <address className="footer-address">
            {SITE.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <ul className="footer-list">
            <li>
              <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
            </li>
            <li>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp is best
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          </ul>
          <div className="social-row">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Giants Cup on Facebook">
              <FacebookIcon />
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Giants Cup on Instagram">
              <InstagramIcon />
            </a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Message Giants Cup on WhatsApp">
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-base">
        <p>© {new Date().getFullYear()} Giants Cup Wilderness Reserve. All rights reserved.</p>
      </div>
    </footer>
  );
}
