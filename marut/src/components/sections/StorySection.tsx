import { ArrowUpRight } from 'lucide-react'
import { images } from '../../data/siteContent'

export function StorySection() {
  return <section className="story-section section-pad" id="story">
    <div className="story-art" data-reveal><div className="story-image-main"><img className="parallax-img" src={images.story} alt="Freshly harvested produce"/></div><div className="story-image-small"><img src={images.flowers} alt="Colourful edible flowers"/></div><div className="story-orbit"><span>GROWN WITH INTENTION · HANDLED WITH CARE · </span></div><span className="image-index">FIG. 01 — THE MARUT WAY</span></div>
    <div className="story-copy" data-reveal><p className="eyebrow">The MARUT way</p><h2>More than<br/><em>fresh produce.</em></h2><p>We believe good ingredients make memorable meals. MARUT brings together a diverse range of fresh produce, thoughtfully grown, selected and handled with care.</p><div className="values"><div><span className="value-icon">✳</span><b>Thoughtfully<br/>grown</b></div><div><span className="value-icon">⌁</span><b>Carefully<br/>handled</b></div><div><span className="value-icon">♧</span><b>Kitchen<br/>ready</b></div></div><a className="under-link" href="#process">Discover our approach <ArrowUpRight size={15}/></a></div>
  </section>
}
