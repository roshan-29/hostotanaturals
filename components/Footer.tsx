import { CONTACT } from "@/lib/site";

export default function Footer() {
  const tel = CONTACT.phone.replace(/[^\d+]/g, "");
  return (
    <footer id="contact" data-theme="cream" className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="brand/hostota-logo.png" alt="Hostota Naturals" className="footer__logo" width={186} height={101} />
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
        </div>
      </div>
      <p className="footer__legal">© {new Date().getFullYear()} Hostota Naturals</p>
    </footer>
  );
}
