import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import CursorGlow from './CursorGlow'
import Footer from './Footer'
import Loader from './Loader'
import Navbar from './Navbar'
import Sandstorm from './Sandstorm'

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <Loader />
      <Sandstorm />
      <CursorGlow />
      <div className="grain" aria-hidden="true" />
      <Navbar />
      {/* keyed so every navigation replays the sand-wipe + page entrance */}
      <div className="route-wipe" key={`wipe-${pathname}`} aria-hidden="true" />
      <main className="page" key={pathname}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}
