import PageHero from './PageHero'
import Reveal from '../components/Reveal'
import TiltCard from '../components/TiltCard'
import { PRIZES, SPECIAL_PRIZES } from '../data/event'

export default function Prizes() {
  return (
    <>
      <PageHero kicker="Prizes" title="Spice for the Victors" sub="The ones who control the spice control the universe. Here's what's up for grabs." />
      <section className="section">
        <div className="prize-grid">
          {PRIZES.map((p, i) => (
            <Reveal key={p.place} delay={i * 130} variant="zoom">
              <TiltCard className={`prize-big prize-big-${p.place}`}>
                <span className="prize-place">{p.place}</span>
                <span className="prize-rank">{p.rank}</span>
                <span className="prize-amt">{p.amount}</span>
                <ul>
                  {p.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <h2 className="section-title center small-gap">Special honours</h2>
        <div className="special-grid">
          {SPECIAL_PRIZES.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className="special">
              <h3>{s.title}</h3>
              <p className="muted">{s.detail}</p>
            </Reveal>
          ))}
        </div>
        <p className="fine center">* Subject to sponsor confirmation. Every participant gets a certificate and swag.</p>
      </section>
    </>
  )
}
