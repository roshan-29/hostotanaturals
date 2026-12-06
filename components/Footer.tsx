"use client";

import { scrollToId } from "./SmoothScroll";
import { CONTACT } from "@/lib/site";

const TRUST = [
  { title: "100% natural ingredients", text: "Real mangoes, real spices, cold-pressed oil." },
  { title: "Zero artificial preservatives", text: "Cured the traditional way with salt, spice and oil." },
  { title: "Small batches in Sirsi", text: "Made by hand in Heggarni, Uttara Kannada." },
];

export default function Footer() {
  const tel = CONTACT.phone.replace(/[^\d+]/g, "");
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };
  return (
    <footer id="contact" className="footer">
      <ul className="trust">
        {TRUST.map((t, i) => (
          <li key={t.title}>
            <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
              <circle cx="20" cy="20" r="19" fill="none" stroke="#F6F3EB" strokeOpacity="0.4" />
              {i === 0 && <path d="M12 26c0-10 8-15 17-15-1 9-6 16-15 16M12 26l9-8" stroke="#F6F3EB" strokeWidth="1.8" fill="none" strokeLinecap="round" />}
              {i === 1 && <path d="M13 13l14 14M27 13a10 10 0 1 1-14 0" stroke="#F6F3EB" strokeWidth="1.8" fill="none" strokeLinecap="round" />}
              {i === 2 && <path d="M13 28h14M15 28V17h10v11M14 17h12l-2-4h-8Z" stroke="#F6F3EB" strokeWidth="1.8" fill="none" strokeLinejoin="round" />}
            </svg>
            <div>
              <p className="trust__title">{t.title}</p>
              <p className="trust__text">{t.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__chip">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="brand/hostota-logo.png" alt="Hostota Naturals" className="footer__logo" width={186} height={101} />
          </span>
          <p className="footer__tag">Authentic Malnad flavours, homemade in Sirsi.</p>
        </div>
        <div className="footer__cols">
          <div>
            <p className="eyebrow">Contact</p>
            <p className="footer__text">
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <br />
              <a href={`tel:${tel}`}>{CONTACT.phone}</a>
            </p>
          </div>
          <div>
            <p className="eyebrow">Find us</p>
            <address className="footer__text">
              38/ Hostota, Siddhapura, Heggarni 581331
              <br />
              near Sirsi, Uttara Kannada, Karnataka
              <br />
              <br />
              Pattanagere, Bengaluru, Karnataka
            </address>
          </div>
          <div>
            <p className="eyebrow">Explore</p>
            <p className="footer__text">
              <a href="#process" onClick={go("process")}>Our process</a>
              <br />
              <a href="#shop" onClick={go("shop")}>Shop</a>
            </p>
          </div>
        </div>
      </div>
      <p className="footer__legal">© {new Date().getFullYear()} Hostota Naturals · Heggarni, Sirsi, Karnataka</p>
    </footer>
  );
}
