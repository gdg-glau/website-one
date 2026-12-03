import { useEffect, useRef } from 'react'

/** Layered parallax dunes with a blazing sun and two moons. */
export default function Dunes() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => ref.current?.style.setProperty('--sy', String(window.scrollY)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div className="dunes" ref={ref} aria-hidden="true">
      <div className="sun" />
      <div className="moon moon-a" />
      <div className="moon moon-b" />
      <svg className="dune d1" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path d="M0 200 Q180 90 380 170 T760 140 T1120 180 T1440 120 V320 H0Z" />
      </svg>
      <svg className="dune d2" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path d="M0 240 Q240 150 520 220 T1000 190 T1440 230 V320 H0Z" />
      </svg>
      <svg className="dune d3" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path d="M0 270 Q300 200 640 260 T1200 240 T1440 260 V320 H0Z" />
      </svg>
    </div>
  )
}
