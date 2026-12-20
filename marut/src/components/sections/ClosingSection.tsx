import { ArrowUpRight, Leaf } from 'lucide-react'
export function ClosingSection() {
  return <section className="closing" id="contact"><div className="closing-leaf left">✳</div><div className="closing-leaf right">✳</div><p className="eyebrow light">A little more goodness, every day</p><h2>Let's bring something<br/><em>fresh to your table.</em></h2><p className="closing-sub">For orders, partnerships or a simple hello — we'd love to hear from you.</p><a className="button button-light" href="https://wa.me/" target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={16}/></a><span className="closing-mark">MARUT <Leaf size={20}/></span></section>
}
