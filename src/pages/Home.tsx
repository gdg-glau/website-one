import { Link } from 'react-router'
import Countdown from '../components/Countdown'
import CountUp from '../components/CountUp'
import Dunes from '../components/Dunes'
import Marquee from '../components/Marquee'
import RegisterButton from '../components/RegisterButton'
import Reveal from '../components/Reveal'
import Sandworm from '../components/Sandworm'
import ScrambleText from '../components/ScrambleText'
import SectionHeading from '../components/SectionHeading'
import TiltCard from '../components/TiltCard'
import { EVENT, MARQUEE, PRIZES, SPONSORS, STATS } from '../data/event'

const STEPS = [
  { title: 'Register', detail: 'Sign up your team of 2–4 once sign-ups open.' },
  { title: 'Arrive', detail: 'Check in at GLA on the morning of 15 Feb.' },
  { title: 'Build', detail: 'Hack on any idea you like, with mentors on hand.' },
  { title: 'Pitch', detail: 'Demo to the judges and take home the prizes.' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <Dunes />
        <div className="hero-inner">
          <h1 className="hero-title">
            <ScrambleText text={EVENT.name} delay={1300} className="ht-b" />
          </h1>
          <p className="hero-tag">
            <span>36 hours.</span> <span>One desert.</span> <span className="spice-text">{EVENT.tagline}</span>
          </p>
          <p className="hero-meta">
            {EVENT.venue} &nbsp;·&nbsp; {EVENT.dateLabel}
          </p>
          <Countdown to={EVENT.startsAt} ends={EVENT.endsAt} />
          <div className="hero-ctas">
            <RegisterButton />
            <Link className="btn btn-ghost" to="/schedule">
              See the schedule
            </Link>
          </div>
          <p className="hero-hint">
            <kbd>Click</kbd> anywhere to stir the sand · <kbd>Hold</kbd> to summon a dust devil
          </p>
        </div>
        <a href="#prophecy" className="scroll-hint" aria-label="Scroll down">
          <span />
        </a>
      </section>

      <Marquee items={MARQUEE} />

      <section id="prophecy" className="section">
        <div className="split">
          <Reveal variant="left">
            <p className="kicker">The Prophecy</p>
            <h2 className="section-title">
              A hackathon forged
              <br />
              in <span className="spice-text">sand & fire</span>
            </h2>
            <p className="lead">
              Every great builder has a desert to cross. For 36 hours across 15 and 16 February, GLA University becomes a desert planet: harsh, beautiful, and
              ruled by whoever ships.
            </p>
            <p className="muted">
              Team up, learn from mentors who've ridden the worm before, and build something the galaxy hasn't seen. Whether
              it's your first hackathon or your fiftieth, the desert will change you.
            </p>
          </Reveal>
          <div className="stats">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 120} variant="zoom" className="stat">
                <span className="stat-num">
                  <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </span>
                <span className="stat-label">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeading kicker="How it works" title="From sand to ship" sub="Build anything. No fixed themes, no restrictions on stack." />
        <ol className="steps">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 110} className="step">
              <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p className="muted">{step.detail}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section worm-section">
        <SectionHeading kicker="Shai-Hulud stirs" title="Ride the worm" sub="Move your cursor through the sands below. Something ancient is listening." />
        <Reveal variant="zoom" className="worm-frame">
          <Sandworm />
          <p className="worm-caption">Walk without rhythm… or don't.</p>
        </Reveal>
      </section>

      <section className="section">
        <SectionHeading kicker="The Spoils" title="Spice for the victors" />
        <div className="podium">
          {[PRIZES[1], PRIZES[0], PRIZES[2]].map((p, i) => (
            <Reveal key={p.place} delay={i * 140} className={`podium-col podium-${p.place}`}>
              <TiltCard className="prize-card">
                <span className="prize-place">{p.place}</span>
                <span className="prize-amt">{p.amount}</span>
                <span className="prize-rank">{p.rank}</span>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <Reveal className="center">
          <Link to="/prizes" className="btn btn-ghost">
            See all prizes
          </Link>
        </Reveal>
      </section>

      <section className="section">
        <SectionHeading kicker="Allies of the Sietch" title="Sponsors & partners" sub="Want your logo on HACKTOPUS? Reach out." />
        <div className="sponsors">
          {SPONSORS.map((s, i) => (
            <Reveal key={i} delay={i * 70} className="sponsor">
              {s}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section final-cta">
        <Reveal variant="zoom">
          <p className="kicker">The desert is calling</p>
          <h2 className="mega">
            FEAR IS THE
            <br />
            <span className="spice-text">MIND-KILLER</span>
          </h2>
          <p className="lead">Sign-ups open soon. Keep watch so you're not left on the wrong side of the shield wall.</p>
          <RegisterButton>Claim your seat</RegisterButton>
        </Reveal>
      </section>
    </>
  )
}
