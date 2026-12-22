import { ArrowUpRight, Leaf } from 'lucide-react'

const MARUT_WHATSAPP_NUMBER = '918296102009'
const CONTACT_MESSAGE =
  "Hi MARUT! I'd like to know more about your fresh produce. Could you please share the available varieties, pricing and ordering details?"

const whatsappUrl = `https://wa.me/${MARUT_WHATSAPP_NUMBER}?text=${encodeURIComponent(CONTACT_MESSAGE)}`

export function ClosingSection() {
  return (
    <section className="closing" id="contact">
      <div className="closing-leaf left">✳</div>
      <div className="closing-leaf right">✳</div>
      <p className="eyebrow light">A little more goodness, every day</p>
      <h2>
        Let's bring something<br />
        <em>fresh to your table.</em>
      </h2>
      <p className="closing-sub">
        For orders, partnerships or a simple hello — we'd love to hear from you.
      </p>
      <a
        className="button button-light"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Start a conversation with MARUT on WhatsApp"
      >
        Start a conversation <ArrowUpRight size={16} />
      </a>
      <span className="closing-mark">
        MARUT <Leaf size={20} />
      </span>
    </section>
  )
}
