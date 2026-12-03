import { Link } from 'react-router'
import { EVENT } from '../data/event'
import Marquee from './Marquee'
import SocialIcon from './SocialIcon'

export default function Footer() {
  return (
    <footer className="footer">
      <Marquee items={['THE CODE MUST FLOW', 'FEAR IS THE MIND-KILLER', 'SHIP IT', 'WALK WITHOUT RHYTHM']} reverse />
      <div className="footer-grid">
        <div>
          <p className="footer-brand">
            <img src="/icon.svg" alt="" width="36" height="36" />
            <span>
              HACK<b>TOPUS</b>
            </span>
            <small>{EVENT.edition}</small>
          </p>
          <p className="muted">
            Organised by <strong>{EVENT.organizer}</strong>.
            <br />
            {EVENT.venue} · {EVENT.dateLabel}
          </p>
        </div>
        <div>
          <p className="footer-h">Navigate</p>
          <Link to="/schedule">Schedule</Link>
          <Link to="/prizes">Prizes</Link>
          <Link to="/faq">FAQ</Link>
        </div>
        <div>
          <p className="footer-h">Follow GLA University</p>
          <div className="socials">
            {EVENT.socials.map((s) => (
              <a key={s.id} href={s.href} target="_blank" rel="noreferrer" aria-label={`GLA University on ${s.label}`} title={s.label} className="social">
                <SocialIcon id={s.id} />
              </a>
            ))}
          </div>
          <a href={`mailto:${EVENT.contactEmail}`}>{EVENT.contactEmail}</a>
        </div>
      </div>
      <p className="footer-fine">
        A fan-themed student event inspired by desert sci-fi. Not affiliated with or endorsed by the Dune franchise, Legendary or Warner Bros.
      </p>
    </footer>
  )
}
