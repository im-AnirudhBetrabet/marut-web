import { ArrowRight } from 'lucide-react'
import { images } from '../../data/siteContent'

export function AudienceSection() {
  return <section className="audiences section-pad">
    <article className="audience-card business-card" id="business"><img src={images.chef} alt="Chef preparing fresh ingredients"/><div className="audience-overlay"/><div className="audience-content"><p className="eyebrow light">For businesses</p><h2>A reliable produce<br/><em>partner for your kitchen.</em></h2><p>Restaurants, cafés, hotels and chefs — let's create a supply relationship that works for your kitchen.</p><a className="button button-light" href="#contact">Partner with MARUT <ArrowRight size={15}/></a></div><span className="audience-index">01 / PARTNERSHIPS</span></article>
    <article className="audience-card home-card" id="home-customer"><img src={images.home} alt="Fresh produce prepared for a home meal"/><div className="audience-overlay light-overlay"/><div className="audience-content"><p className="eyebrow">For home</p><h2>Fresh, flavourful<br/><em>produce for your table.</em></h2><p>Bring the goodness of thoughtfully selected produce into your everyday meals.</p><a className="button button-dark" href="#contact">Explore for home <ArrowRight size={15}/></a></div><span className="audience-index dark-index">02 / EVERYDAY</span></article>
  </section>
}
