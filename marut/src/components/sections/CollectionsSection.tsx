import { ArrowUpRight } from 'lucide-react'
import { collections } from '../../data/siteContent'

type Props = { sectionRef: React.RefObject<HTMLElement | null>; activeCollection: number }

const collectionPaths: Record<string, string> = {
  'Microgreens': 'microgreens',
  'Edible flowers': 'edible-flowers',
  'Leafy greens': 'leafy-greens',
  'English vegetables': 'english-vegetables',
  'Sprouts': 'sprouts',
}
export function CollectionsSection({ sectionRef, activeCollection }: Props) {
  return (
    <section className="collections-section" id="produce" ref={sectionRef}>
      <div className="collections-heading">
        <p className="eyebrow">Our produce <span className="tiny-rule"></span> 05 collections</p>
        <h2>Five collections.<br /><em>Endless possibilities.</em></h2>
        <p className="collections-intro">A considered selection of fresh ingredients for every kind of kitchen.</p>
      </div>
      <div className="showcase-window">
        <div className="showcase-track">{collections.map(item => <article className="showcase-card" key={item.no}>
            <div className="showcase-photo">
              <img src={item.image} alt={item.name} />
              <span className="card-number">{item.no}</span>
              <span className="card-tag">{item.tag}</span>
            </div>
            <div className="showcase-info">
              <div>
                <h3>
                  <a href={`/produce/${collectionPaths[item.name]}/`}>{item.name}</a>
                </h3>
                <p>{item.line}</p>
              </div>
              <a href={`/produce/${collectionPaths[item.name]}/`} aria-label={`Explore ${item.name}`}>
              <ArrowUpRight size={19} /></a>
            </div>
          </article>
        )}
        </div>
      </div>
      <div className="collection-progress">
        <span>EXPLORE COLLECTIONS</span>
        <div className="progress-track">
          <i style={{ width: `${((activeCollection + 1) / 5) * 100}%` }} />
        </div>
        <span>0{activeCollection + 1} <small>/ 05</small></span>
      </div>
      <div className="mobile-collection-list">
        {collections.map(item => <article className="mobile-collection" key={item.no}><img src={item.image} alt={item.name} /><div><h3><a href={`/produce/${collectionPaths[item.name]}/`}>{item.name}</a></h3><p>{item.line}</p></div><a href={`/produce/${collectionPaths[item.name]}/`} aria-label={`Explore ${item.name}`}><ArrowUpRight size={18} /></a></article>)}
      </div>
    </section>
  )
}
