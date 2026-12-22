import { Instagram, Mail, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER  = '918296102009'
const WHATSAPP_DISPLAY = '+91 82961 02009'
const CONTACT_EMAIL    = 'info@marut.co.in'
const INSTAGRAM_HANDLE = '@marut_farms'

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a className="brand brand-image footer-brand" href="#home" aria-label="MARUT home">
          <img src="/marut-logo.png" alt="MARUT" />
        </a>

        <p>Thoughtfully grown.<br />Made for good kitchens.</p>

        <div className="footer-links">
          <a href="#produce">Our produce</a>
          <a href="#story">Our story</a>
          <a href="#business">For businesses</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact-links" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <a
            href={`https://www.instagram.com/marut_farms`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
            title={`Instagram ${INSTAGRAM_HANDLE}`}
            style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10 }}
          >
            <Instagram size={17} />
            <span>{INSTAGRAM_HANDLE}</span>
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp ${WHATSAPP_DISPLAY}`}
            title={`WhatsApp ${WHATSAPP_DISPLAY}`}
            style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10 }}
          >
            <MessageCircle size={17} />
            <span>{WHATSAPP_DISPLAY}</span>
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            aria-label={`Email ${CONTACT_EMAIL}`}
            title={CONTACT_EMAIL}
            style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10 }}
          >
            <Mail size={17} />
            <span>{CONTACT_EMAIL}</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} MARUT. All rights reserved.</span>
        <span>FRESHNESS, WITH INTENTION.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}
