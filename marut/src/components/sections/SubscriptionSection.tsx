import { CalendarDays, Sprout, Truck, IndianRupee, ArrowDown } from 'lucide-react'

const stages = [
  {
    number: '01',
    eyebrow: 'START WITH A PLAN',
    title: 'Subscribe & plan',
    description: 'Set your subscription preferences so we can understand your kitchen’s weekly needs and plan planting efficiently.',
    detail: 'YOUR NEEDS SET THE PLAN',
    Icon: CalendarDays,
  },
  {
    number: '02',
    eyebrow: 'GROWN AROUND YOUR NEEDS',
    title: 'Targeted growing',
    description: 'We reserve dedicated growing trays and plan cultivation specifically around your agreed weekly requirements.',
    detail: 'PLANNED. GROWN. WITH INTENTION.',
    Icon: Sprout,
  },
  {
    number: '03',
    eyebrow: 'FRESH ON YOUR SCHEDULE',
    title: 'Tuesday & Friday deliveries',
    description: 'We harvest and deliver fresh on Tuesdays and Fridays, following the rhythm of your subscription plan.',
    detail: 'HARVESTED FRESH. DELIVERED ON SCHEDULE.',
    Icon: Truck,
  },
  {
    number: '04',
    eyebrow: 'A SMARTER WAY TO SOURCE',
    title: 'Affordable rates',
    description: 'Scheduled planning helps us grow more efficiently, keeping subscription rates competitive for your business.',
    detail: 'CONSISTENCY THAT MAKES SENSE',
    Icon: IndianRupee,
  },
]

export function SubscriptionSection({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  return (
    <section className="subscription-section" id="subscription" ref={sectionRef} data-active-stage="0">
      <div className="subscription-heading">
        <p className="eyebrow">A BETTER WAY TO PLAN FRESH</p>
        <h2>Freshness, <em>in rhythm.</em></h2>
        <p className="subscription-intro">A considered subscription cycle for kitchens that value consistency.</p>
      </div>

      <div className="subscription-experience">
        <div className="subscription-dial-wrap" aria-label="Four stages of the MARUT business subscription">
          <div className="subscription-dial" data-subscription-dial>
            <svg className="subscription-rings" viewBox="0 0 600 600" aria-hidden="true">
              <circle className="subscription-ring-base" cx="300" cy="300" r="232" />
              <circle className="subscription-ring-progress" data-subscription-progress cx="300" cy="300" r="232" />
              <circle className="subscription-ring-inner" cx="300" cy="300" r="190" />
              {Array.from({ length: 60 }, (_, index) => {
                const angle = (index * 6 - 90) * Math.PI / 180
                const major = index % 5 === 0
                const r1 = major ? 214 : 220
                const r2 = 228
                return <line key={index} x1={300 + Math.cos(angle) * r1} y1={300 + Math.sin(angle) * r1} x2={300 + Math.cos(angle) * r2} y2={300 + Math.sin(angle) * r2} className={major ? 'subscription-tick major' : 'subscription-tick'} />
              })}
            </svg>
            <div className="subscription-dial-rotor" data-subscription-rotor>
              {stages.map((stage, index) => {
                const angle = index * 90
                return (
                  <div className={`subscription-marker subscription-marker-${index + 1}${index === 0 ? ' is-active' : ''}`} data-subscription-marker={index} key={stage.number} style={{ transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-38.6667cqw) rotate(${-angle}deg)` }}>
                    <span className="subscription-marker-number">{stage.number}</span>
                    <span className="subscription-marker-label">{stage.title}</span>
                  </div>
                )
              })}
            </div>
            <div className="subscription-dial-core">
              <span className="subscription-core-kicker">THE MARUT</span>
              <div className="subscription-core-icon" data-subscription-core-icon>
                <CalendarDays className="is-active" data-core-icon="0" strokeWidth={1.15} />
                <Sprout data-core-icon="1" strokeWidth={1.15} />
                <Truck data-core-icon="2" strokeWidth={1.15} />
                <IndianRupee data-core-icon="3" strokeWidth={1.15} />
              </div>
              <span className="subscription-core-word">SUBSCRIPTION</span>
              <span className="subscription-core-caption">A CYCLE OF FRESHNESS</span>
            </div>
          </div>
          <span className="subscription-dial-note">SCROLL TO TURN THE DIAL <ArrowDown size={12} /></span>
        </div>

        <div className="subscription-stage-panel" aria-live="polite">
          <span className="subscription-stage-index">THE SUBSCRIPTION CYCLE <b data-subscription-count>01 / 04</b></span>
          {stages.map((stage, index) => {
            const Icon = stage.Icon
            return (
              <article className={`subscription-stage-copy${index === 0 ? ' is-active' : ''}`} data-subscription-copy={index} key={stage.number}>
                <span className="subscription-stage-eyebrow">{stage.eyebrow}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                <span className="subscription-stage-detail"><Icon size={17} strokeWidth={1.4} /> {stage.detail}</span>
              </article>
            )
          })}
          <div className="subscription-stage-progress"><span data-subscription-progress-line /></div>
          <span className="subscription-stage-foot">BUILT AROUND YOUR KITCHEN. GROWN BY MARUT.</span>
        </div>
      </div>
    </section>
  )
}
