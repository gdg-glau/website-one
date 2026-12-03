import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="page-hero notfound">
      <p className="kicker">Error 404</p>
      <h1 className="mega">
        LOST IN THE
        <br />
        <span className="spice-text">DEEP DESERT</span>
      </h1>
      <p className="lead">This dune has no sietch. The worm may have eaten this page.</p>
      <Link className="btn btn-spice" to="/">
        <span>Return to safety</span>
        <i aria-hidden="true">→</i>
      </Link>
    </section>
  )
}
