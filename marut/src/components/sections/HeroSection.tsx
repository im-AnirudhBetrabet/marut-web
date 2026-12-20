import { ArrowDown, ArrowRight, ArrowUpRight, Leaf } from 'lucide-react'
import { images } from '../../data/siteContent'

export function HeroSection() {
  return <section className="hero">
    <div className="hero-copy">
      <p className="eyebrow hero-kicker">Premium fresh produce <span></span> Bengaluru, India</p>
      <h1 className="hero-title"><span className="line">A world of</span><span className="line italic">fresh possibilities.</span></h1>
      <p className="hero-description">Thoughtfully grown produce for kitchens that value quality, flavour and freshness. From delicate edible flowers to everyday greens.</p>
      <div className="hero-actions"><a className="button button-dark" href="#produce">Explore our produce <ArrowRight size={16} /></a><a className="text-link" href="#business">Partner with us <ArrowUpRight size={16} /></a></div>
      <div className="hero-note"><span className="note-line"></span><span>Grown with care. Shared with purpose.</span></div>
    </div>
    <div className="hero-visual"><img src={images.hero} alt="A fresh assortment of greens and produce"/><div className="hero-visual-wash"></div><div className="hero-stamp"><span>THE GOODNESS<br/>OF GROWING</span><Leaf size={23}/></div><div className="hero-image-caption">FRESHNESS, IN EVERY DETAIL <span>01 / 05</span></div></div>
    <a className="scroll-cue" href="#story"><span>Scroll to explore</span><ArrowDown size={15}/></a>
  </section>
}
