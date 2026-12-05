import MangoMark from "./MangoMark";

export default function Footer() {
  return (
    <footer id="contact" data-theme="cream" className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <MangoMark size={44} />
          <p className="footer__name">Hostota Naturals</p>
        </div>
        <div className="footer__cols">
          <div>
            <p className="eyebrow">Contact</p>
            {/* Placeholder: add phone / WhatsApp / email once confirmed. */}
            <p className="footer__text">Phone and email coming soon.</p>
          </div>
          <div>
            <p className="eyebrow">Find us</p>
            <address className="footer__text">
              38/ Hostota, Siddhapura, Heggarni 581331
              <br />
              near Sirsi, Uttara Kannada, Karnataka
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
