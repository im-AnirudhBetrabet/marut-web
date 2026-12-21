import { useState }                                   from 'react'
import { ArrowDown, ChevronDown }                     from 'lucide-react'
import { lifecycleJourneys, type LifecycleJourneyId } from '../../data/siteContent'

type Props = { sectionRef: React.RefObject<HTMLElement | null>; onJourneyChange: (id: LifecycleJourneyId) => void }

export function LifecycleSection({ sectionRef, onJourneyChange }: Props) {
  const [selectedId, setSelectedId] = useState<LifecycleJourneyId>('microgreens')
  const journey = lifecycleJourneys.find(item => item.id === selectedId) ?? lifecycleJourneys[0]
  const stages = journey.stages
  const stageCount = String(stages.length).padStart(2, '0')

  return (
    <section className="lifecycle-section" id="process" ref={sectionRef} data-active-stage="0" data-lifecycle-id={journey.id}>
      <div className="life-backdrop life-desktop-only">
        {stages.map((stage, index) => (
          <div className={`life-photo ${index === 0 ? 'is-visible' : ''}`} key={`${journey.id}-${stage.no}`}>
            <img src={stage.image} alt={`${journey.label}: ${stage.name}`} />
          </div>
        ))}
        <div className="life-image-shade" />
      </div>

      <div className="life-topline life-desktop-only">
        <span>THE MARUT GROWING JOURNEY</span><span>FROM SEED TO DOORSTEP</span>
      </div>

      <div className="life-content life-desktop-only">
        <div className="life-intro">
          <p className="eyebrow">A little care at every stage</p>
          <h2>Good things<br /><em>grow with care.</em></h2>
          <p>{journey.description}</p>
          <label className="life-selector-label" htmlFor="lifecycle-journey-desktop">EXPLORE A GROWING JOURNEY</label>
          <div className="life-select-wrap">
            <select id="lifecycle-journey-desktop" value={selectedId} onChange={event => { const nextId = event.target.value as LifecycleJourneyId; setSelectedId(nextId); onJourneyChange(nextId) }}>
              {lifecycleJourneys.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
          <span className="life-scroll-hint"><ArrowDown size={14} /> KEEP SCROLLING TO FOLLOW THE JOURNEY</span>
        </div>
        {stages.map(stage => (
          <article className="life-scene" key={`${journey.id}-${stage.no}`}>
            <div className="life-copy-inner">
              <span className="life-kicker">THE JOURNEY / {stage.no} — {stageCount}</span>
              <p className="life-overline">{stage.title}</p>
              <h3>{stage.name}</h3>
              <p className="life-description">{stage.description}</p>
              <span className="life-detail">{stage.detail}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="life-footer life-desktop-only">
        <div className="life-steps">{stages.map((stage, index) => <span className={`life-step ${index === 0 ? 'is-active' : ''}`} key={`${journey.id}-${stage.no}`}>{stage.no}</span>)}</div>
        <div className="life-progress"><i className="life-progress-fill" /></div>
        <span className="life-caption">GROWN WITH INTENTION. DELIVERED FRESH.</span>
      </div>

      <div className="life-mobile">
        <header className="life-mobile-intro">
          <p className="eyebrow">A little care at every stage</p>
          <h2>Good things<br /><em>grow with care.</em></h2>
          <p>{journey.description}</p>
          <label className="life-selector-label" htmlFor="lifecycle-journey-mobile">EXPLORE A GROWING JOURNEY</label>
          <div className="life-select-wrap">
            <select id="lifecycle-journey-mobile" value={selectedId} onChange={event => { const nextId = event.target.value as LifecycleJourneyId; setSelectedId(nextId); onJourneyChange(nextId) }}>
              {lifecycleJourneys.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
          <span className="life-mobile-scroll-hint"><ArrowDown size={14} /> SCROLL TO FOLLOW THE JOURNEY</span>
        </header>

        <div className="life-mobile-story">
          <div className="life-mobile-sticky" aria-live="polite">
            <div className="life-mobile-photos">
              {stages.map((stage, index) => (
                <div className={`life-mobile-photo ${index === 0 ? 'is-active' : ''}`} key={`${journey.id}-${stage.no}`}>
                  <img src={stage.image} alt={`${journey.label}: ${stage.name}`} />
                </div>
              ))}
            </div>
            <div className="life-mobile-shade" />
            <div className="life-mobile-topline">
              <span>THE MARUT GROWING JOURNEY</span><span className="life-mobile-count">01 / {stageCount}</span>
            </div>
            <div className="life-mobile-copy">
              {stages.map((stage, index) => (
                <article className={`life-mobile-stage-copy ${index === 0 ? 'is-active' : ''}`} key={`${journey.id}-${stage.no}`}>
                  <span className="life-kicker">THE JOURNEY / {stage.no} — {stageCount}</span>
                  <p className="life-overline">{stage.title}</p>
                  <h3>{stage.name}</h3>
                  <p className="life-description">{stage.description}</p>
                  <span className="life-detail">{stage.detail}</span>
                </article>
              ))}
            </div>
            <div className="life-mobile-progress">
              <div className="life-mobile-steps">{stages.map((stage, index) => <span className={`life-mobile-step ${index === 0 ? 'is-active' : ''}`} key={`${journey.id}-${stage.no}`}>{stage.no}</span>)}</div>
              <div className="life-progress"><i className="life-mobile-progress-fill" /></div>
              <span className="life-mobile-caption">GROWN WITH INTENTION. DELIVERED FRESH.</span>
            </div>
          </div>
          <div className="life-mobile-markers" aria-hidden="true">
            {stages.map(stage => <div className="life-mobile-marker" data-stage={stage.no} key={`${journey.id}-${stage.no}`} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
