import { ArrowDown } from 'lucide-react'
import { lifecycleStages } from '../../data/siteContent'

type Props = { sectionRef: React.RefObject<HTMLElement | null> }

export function LifecycleSection({ sectionRef }: Props) {
  return (
    <section className="lifecycle-section" id="process" ref={sectionRef} data-active-stage="0">
    {/* Desktop: pinned, scroll-scrubbed scene */}
    <div className="life-backdrop life-desktop-only">
      {lifecycleStages.map((stage, index) => (
        <div className={`life-photo ${index === 0 ? 'is-visible' : ''}`} key={stage.no}>
          <img src={stage.image} alt="" />
        </div>
      ))}
      <div className="life-image-shade"/>
    </div>
    <div className="life-topline life-desktop-only">
      <span>THE MARUT GROWING JOURNEY</span><span>FROM SEED TO DOORSTEP</span>
    </div>
    <div className="life-content life-desktop-only">
      <div className="life-intro">
        <p className="eyebrow">A little care at every stage</p>
        <h2>Good things<br/><em>grow with care.</em></h2>
        <p>Follow the journey of our microgreens — from the first seed to the moment they reach your kitchen.</p>
        <span className="life-scroll-hint"><ArrowDown size={14}/> KEEP SCROLLING TO FOLLOW THE JOURNEY</span>
      </div>
      {lifecycleStages.map(stage => (
        <article className="life-scene" key={stage.no}>
          <div className="life-copy-inner">
            <span className="life-kicker">THE JOURNEY / {stage.no} — 06</span>
            <p className="life-overline">{stage.title}</p>
            <h3>{stage.name}</h3>
            <p className="life-description">{stage.description}</p>
            <span className="life-detail">{stage.detail}</span>
          </div>
        </article>
      ))}
    </div>
    <div className="life-footer life-desktop-only">
      <div className="life-steps">{lifecycleStages.map(stage => <span className={`life-step ${stage.no === '01' ? 'is-active' : ''}`} key={stage.no}>{stage.no}</span>)}</div>
      <div className="life-progress"><i className="life-progress-fill"/></div>
      <span className="life-caption">GROWN WITH INTENTION. DELIVERED FRESH.</span>
    </div>

    {/* Mobile: one sticky story panel, with scroll markers controlling its content */}
    <div className="life-mobile">
      <header className="life-mobile-intro">
        <p className="eyebrow">A little care at every stage</p>
        <h2>Good things<br/><em>grow with care.</em></h2>
        <p>Follow the journey of our microgreens — from the first seed to the moment they reach your kitchen.</p>
        <span><ArrowDown size={14}/> SCROLL TO FOLLOW THE JOURNEY</span>
      </header>

      <div className="life-mobile-story">
        <div className="life-mobile-sticky" aria-live="polite">
          <div className="life-mobile-photos">
            {lifecycleStages.map((stage, index) => (
              <div className={`life-mobile-photo ${index === 0 ? 'is-active' : ''}`} key={stage.no}>
                <img src={stage.image} alt="" />
              </div>
            ))}
          </div>
          <div className="life-mobile-shade"/>
          <div className="life-mobile-topline">
            <span>THE MARUT GROWING JOURNEY</span><span className="life-mobile-count">01 / 06</span>
          </div>
          <div className="life-mobile-copy">
            {lifecycleStages.map((stage, index) => (
              <article className={`life-mobile-stage-copy ${index === 0 ? 'is-active' : ''}`} key={stage.no}>
                <span className="life-kicker">THE JOURNEY / {stage.no} — 06</span>
                <p className="life-overline">{stage.title}</p>
                <h3>{stage.name}</h3>
                <p className="life-description">{stage.description}</p>
                <span className="life-detail">{stage.detail}</span>
              </article>
            ))}
          </div>
          <div className="life-mobile-progress">
            <div className="life-mobile-steps">{lifecycleStages.map((stage, index) => <span className={`life-mobile-step ${index === 0 ? 'is-active' : ''}`} key={stage.no}>{stage.no}</span>)}</div>
            <div className="life-progress"><i className="life-mobile-progress-fill"/></div>
            <span className="life-mobile-caption">GROWN WITH INTENTION. DELIVERED FRESH.</span>
          </div>
        </div>

        <div className="life-mobile-markers" aria-hidden="true">
          {lifecycleStages.map(stage => <div className="life-mobile-marker" data-stage={stage.no} key={stage.no}/>)}
        </div>
      </div>
    </div>
  </section>
  )
}
