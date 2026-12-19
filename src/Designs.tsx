import { memo, useEffect, useState, type CSSProperties } from 'react'
import { career, featured, me } from './data'

type Poster = {
  title: string[]
  text: string
  bg: string
  fg: string
  label: string
  size: number
}

const lc = (s: string) => s.toLowerCase()

const POSTERS: Poster[] = [
  {
    title: ['oohsai'],
    text: lc(
      'i build backend systems • support enterprise identity platforms • research fpga and embedded hardware • based in hyderabad, india • software and systems engineer • analyst at deloitte usi',
    ),
    bg: '#0a0a0a',
    fg: '#ffffff',
    label: 'about',
    size: 0.14,
  },
  {
    title: ['selected', 'work'],
    text: lc(featured.map((p) => `${p.name} — ${p.line}`).join(' • ')),
    bg: '#1f3bff',
    fg: '#ffffff',
    label: 'projects',
    size: 0.115,
  },
  {
    title: ['career'],
    text: lc(career.map((j) => `${j.org} — ${j.role} — ${j.when} — ${j.where}`).join(' • ')),
    bg: '#e8321e',
    fg: '#ffffff',
    label: 'career',
    size: 0.14,
  },
  {
    title: ['say', 'hi'],
    text: lc(`${me.email} • ${me.github.replace('https://', '')} • ${me.linkedin.replace('https://www.', '')} • open to good work • write anytime`),
    bg: '#0d2b1e',
    fg: '#c9ffd9',
    label: 'contact',
    size: 0.17,
  },
]

const C = 200
const FONT = 12
const PITCH = FONT * 1.55
const TURNS = 3
const R0 = 190

function spiral() {
  const steps = TURNS * 120
  let d = ''
  let len = 0
  let px = 0
  let py = 0
  for (let k = 0; k <= steps; k++) {
    const t = k / steps
    const th = -Math.PI / 2 + t * TURNS * 2 * Math.PI
    const r = R0 - PITCH * TURNS * t
    const x = C + r * Math.cos(th)
    const y = C + r * Math.sin(th)
    d += `${k ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)} `
    if (k) len += Math.hypot(x - px, y - py)
    px = x
    py = y
  }
  return { d, len }
}

const SPIRAL = spiral()

function fill(text: string) {
  const need = Math.ceil(SPIRAL.len / (FONT * 0.52))
  let t = text
  while (t.length < need) t += ' • ' + text
  return t.slice(0, need)
}

const Rings = memo(function Rings({ id, text }: { id: string; text: string }) {
  return (
    <svg className="poster-rings" viewBox="0 0 400 400" aria-hidden="true">
      <path id={id} d={SPIRAL.d} fill="none" />
      <text fontSize={FONT} textLength={SPIRAL.len - 4} lengthAdjust="spacing">
        <textPath href={`#${id}`}>{fill(text)}</textPath>
      </text>
    </svg>
  )
})

const tz = 'Asia/Kolkata'
const dateFmt = new Intl.DateTimeFormat('en-GB', { timeZone: tz, day: '2-digit', month: '2-digit' })
const timeFmt = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <>
      <p className="poster-side poster-left" aria-label="Date">
        {dateFmt.format(now).replace('/', '.')}
      </p>
      <p className="poster-side poster-right" aria-label="Time">
        {timeFmt.format(now)}
      </p>
    </>
  )
}

export default function Designs() {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    document.title = 'designs · oohsai'
    document.documentElement.classList.add('designs-page')
    return () => {
      document.documentElement.classList.remove('designs-page')
      document.title = 'oohsai'
    }
  }, [])

  const go = (n: number) => {
    setAuto(false)
    setI((POSTERS.length + n) % POSTERS.length)
  }

  useEffect(() => {
    if (!auto) return
    const id = window.setInterval(() => setI((v) => (v + 1) % POSTERS.length), 9000)
    return () => window.clearInterval(id)
  }, [auto])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(i + 1)
      if (e.key === 'ArrowLeft') go(i - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const touch = { x: 0 }
  const p = POSTERS[i]

  return (
    <main className="designs">
      <div
        className="poster"
        style={{ background: p.bg, color: p.fg }}
        onTouchStart={(e) => (touch.x = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.x
          if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1))
        }}
      >
        <nav className="designs-bar">
          <a href="/">← oohsai</a>
          <span>
            {String(i + 1).padStart(2, '0')} / {String(POSTERS.length).padStart(2, '0')}
          </span>
        </nav>

        <Clock />

        <div className="poster-stage" key={i}>
          <Rings id={`s${i}`} text={p.text} />
          <h1 className="poster-title" style={{ '--ts': p.size } as CSSProperties}>
            {p.title.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h1>
        </div>

        <p className="poster-mark">oohsai</p>
        <p className="poster-tag">{p.label}</p>
        <div className="designs-ctl">
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous design">
            ←
          </button>
          <div className="designs-dots">
            {POSTERS.map((q, n) => (
              <button
                key={q.label}
                type="button"
                className={n === i ? 'on' : ''}
                aria-label={`Design ${n + 1}: ${q.label}`}
                aria-current={n === i}
                onClick={() => go(n)}
              />
            ))}
          </div>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next design">
            →
          </button>
        </div>
      </div>
    </main>
  )
}
