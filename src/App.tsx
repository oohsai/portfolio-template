import { useEffect, useState } from 'react'
import { career, certs, education, featured, me } from './data'
import { githubActivity } from './data/github-activity'
import {
  Award,
  Atom,
  Briefcase,
  CircuitBoard,
  Cloud,
  Code,
  Coins,
  Cpu,
  Database,
  Folder,
  Github,
  GraduationCap,
  Moon,
  Sun,
  Globe as Earth,
  Server,
  Sparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react'

type Theme = 'light' | 'dark'
type Tech = { label: string; Icon: LucideIcon }

const TECH: Record<string, Tech[]> = {
  'Distributed Workflow Engine (Zapier)': [
    { label: 'TypeScript', Icon: Code },
    { label: 'Express', Icon: Server },
    { label: 'Kafka', Icon: Zap },
    { label: 'PostgreSQL', Icon: Database },
    { label: 'Next.js', Icon: Earth },
  ],
  'Blog-It': [
    { label: 'TypeScript', Icon: Code },
    { label: 'Cloudflare Workers', Icon: Cloud },
    { label: 'Prisma', Icon: Database },
    { label: 'React', Icon: Atom },
  ],
  'Solana Token Launchpad': [
    { label: 'TypeScript', Icon: Code },
    { label: 'SPL Token', Icon: Coins },
    { label: 'React', Icon: Atom },
  ],
  'FPGA IEEE-754 FPU & CNN Acceleration': [
    { label: 'VHDL', Icon: Cpu },
    { label: 'Artix-7 FPGA', Icon: CircuitBoard },
    { label: 'PyTorch', Icon: Sparkles },
  ],
}


const fmtTime = () =>
  new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', second: '2-digit' }).format(new Date())

function useTime() {
  const [time, setTime] = useState(fmtTime)
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmtTime()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

const COLS = 100
const ROWS = 22
const GROUND = 18
const SPEED = 30
const SCALE = 0.5
const DINO = [
  '.........#######.',
  '.........##.#####',
  '.........#######.',
  '.........#######.',
  '.........####....',
  '.........#####...',
  '#.......######...',
  '#......#######.#.',
  '##....##########.',
  '.###########.##..',
  '..##########.....',
  '...########......',
  '....#####........',
]
const LEGS_A = ['....##...##......', '....#.....#......', '....##....##.....']
const LEGS_B = ['....###.##.......', '......#...#......', '......##..##.....']
const BIRD_UP = ['..#......', '.###.....', '#########', '..#####..', '.........']
const BIRD_DOWN = ['.........', '.........', '#########', '..#####.#', '...###..#']
const DINO_W = 17 * SCALE
const CACTUS_W = 3
const BIRD_W = 9 * 0.45
const BIRD_Y = GROUND - 8.2

type Obstacle = { id: number; kind: 'cactus' | 'bird'; x: number }
type View = { x: number; y: number; duck: boolean; leg: number; wing: number; t: number; obs: Obstacle[] }

function sprite(rows: string[], y0: number, keyPrefix: string) {
  return rows.flatMap((row, y) =>
    [...row].map((c, x) =>
      c === '.' ? null : <rect key={`${keyPrefix}${x}-${y}`} x={x} y={y0 + y} width={1} height={1} className="px-dino" />,
    ),
  )
}

function wrap(v: number, size: number) {
  return ((v % size) + size) % size
}

function PixelQuest() {
  const [view, setView] = useState<View>({ x: 12, y: 0, duck: false, leg: 0, wing: 0, t: 0, obs: [] })

  useEffect(() => {
    const g = { x: 12, y: 0, vy: 0, air: false, obs: [] as Obstacle[], next: 1, id: 0, t: 0 }
    let last = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      g.t += dt
      for (const o of g.obs) o.x -= SPEED * dt
      g.obs = g.obs.filter((o) => o.x > -6)
      g.next -= dt
      if (g.next <= 0) {
        g.obs.push({ id: ++g.id, kind: Math.random() < 0.3 ? 'bird' : 'cactus', x: COLS + 2 })
        g.next = 1.8 + Math.random() * 1.6
      }
      const front = g.x + DINO_W
      let duck = false
      for (const o of g.obs) {
        const w = o.kind === 'cactus' ? CACTUS_W : BIRD_W
        const ahead = o.x - front
        const behind = g.x - (o.x + w)
        const look = o.kind === 'cactus' ? 0.375 * SPEED - (DINO_W + w) / 2 : SPEED * 0.3 + 2
        if (o.kind === 'cactus' && !g.air && ahead > 0 && ahead < look) {
          g.air = true
          g.vy = 45
        } else if (o.kind === 'bird' && !g.air && ahead < look + 2 && behind < 0.5) {
          duck = true
        }
      }
      if (g.air) {
        g.vy -= 120 * dt
        g.y += g.vy * dt
        if (g.y <= 0) {
          g.y = 0
          g.vy = 0
          g.air = false
        }
      }
      setView({
        x: g.x,
        y: g.y,
        duck,
        leg: g.air ? 0 : Math.floor(g.t / 0.1) % 2,
        wing: Math.floor(g.t / 0.2) % 2,
        t: g.t,
        obs: g.obs.map((o) => ({ ...o })),
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const bumps = [8, 31, 55, 79].map((b) => wrap(b - view.t * SPEED, COLS + 6) - 3)
  const clouds = [[12, 3], [58, 5]].map(([cx, cy]) => [wrap(cx - view.t * 4, COLS + 14) - 8, cy])
  const body = view.duck ? `scale(${SCALE * 1.2}, ${SCALE * 0.6})` : `scale(${SCALE})`
  const legs = view.leg === 0 ? LEGS_A : LEGS_B

  return (
    <svg
      className="quest"
      viewBox={`0 0 ${COLS} ${ROWS}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel dinosaur that jumps over cacti and ducks under birds"
    >
      <rect width={COLS} height={ROWS} className="px-sky" />
      {clouds.map(([cx, cy]) => (
        <g key={cy}>
          <rect x={cx + 1} y={cy} width={5} height={1} className="px-c" />
          <rect x={cx} y={cy + 1} width={8} height={1} className="px-c" />
        </g>
      ))}
      <rect x={0} y={GROUND} width={COLS} height={0.25} className="px-ln" />
      {bumps.map((bx, i) => (
        <rect key={i} x={bx} y={GROUND + 1} width={1.6} height={0.25} className="px-ln" />
      ))}
      {view.obs.map((o) =>
        o.kind === 'cactus' ? (
          <g key={o.id} className="px-dino" transform={`translate(${o.x} ${GROUND - 5})`}>
            <rect x={0.9} y={0} width={1.2} height={5} />
            <rect x={0} y={2} width={1} height={0.8} />
            <rect x={0} y={1.2} width={0.8} height={1.6} />
            <rect x={2.1} y={2.6} width={0.9} height={0.8} />
            <rect x={2.2} y={1.6} width={0.8} height={1.8} />
          </g>
        ) : (
          <g key={o.id} transform={`translate(${o.x} ${BIRD_Y}) scale(0.45)`}>
            {sprite(view.wing === 0 ? BIRD_UP : BIRD_DOWN, 0, 'b')}
          </g>
        ),
      )}
      <g transform={`translate(${view.x} ${-view.y})`}>
        <g style={{ transform: body, transformOrigin: `0 ${GROUND}px` }}>
          {sprite(DINO, GROUND - 16, 'h')}
          {sprite(legs, GROUND - 3, 'l')}
        </g>
      </g>
    </svg>
  )
}

function Cursor() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    const move = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY })
    const leave = (e: MouseEvent) => {
      if (!e.relatedTarget) setPos(null)
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('mouseout', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('mouseout', leave)
    }
  }, [])

  if (!pos) return null
  const fmt = (n: number) => String(Math.round(n)).padStart(4, '0')
  return (
    <div className="cursor-hud" aria-hidden="true">
      x {fmt(pos.x)} · y {fmt(pos.y)}
    </div>
  )
}

function SideScroll() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    let timer = 0
    const flash = () => {
      setShow(true)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setShow(false), 5000)
    }
    const inRow = (target: EventTarget | null) =>
      target instanceof Element && target.closest('[data-hscroll]') !== null
    const onWheel = (e: WheelEvent) => {
      if (inRow(e.target)) return
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault()
        flash()
      }
    }
    let x0 = 0
    let y0 = 0
    let row = false
    const onStart = (e: TouchEvent) => {
      x0 = e.touches[0].clientX
      y0 = e.touches[0].clientY
      row = inRow(e.target)
    }
    const onMove = (e: TouchEvent) => {
      if (row) return
      const dx = Math.abs(e.touches[0].clientX - x0)
      const dy = Math.abs(e.touches[0].clientY - y0)
      if (dx > 24 && dx > dy * 1.5) flash()
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onStart, { passive: true })
    window.addEventListener('touchmove', onMove, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchmove', onMove)
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <div className="side-banner" data-show={show} role="status" aria-live="polite">
      <p>Trying something out of the box? Sideways scroll is off here. Keep going down.</p>
      <button type="button" onClick={() => setShow(false)}>
        Got it
      </button>
    </div>
  )
}

export default function App() {
  const time = useTime()
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  const applyTheme = (next: Theme) => {
    document.documentElement.dataset.theme = next
    localStorage.setItem('theme', next)
    setTheme(next)
  }

  const toggle = () => applyTheme(theme === 'dark' ? 'light' : 'dark')

  return (
    <>
      <header className="site-header">
        <div className="identity">
          <p className="identity-name">{me.name}</p>
          <p className="identity-time">Time in Hyderabad · {time}</p>
        </div>
        <a className="designs-link" href="/designs">
          Designs
        </a>
        <button
          className="theme-toggle"
          type="button"
          aria-label={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          aria-pressed={theme === 'dark'}
          onClick={toggle}
        >
          {theme === 'dark' ? <Sun width={18} height={18} aria-hidden /> : <Moon width={18} height={18} aria-hidden />}
        </button>
      </header>

      <main>
        <section className="intro" aria-label="Introduction">
          <p className="hi">
            Hi, I'm <span className="handle">{me.handle}</span>.
          </p>
          <p>
            I'm a <strong>software and systems engineer</strong> from Hyderabad, India. I build backend systems,
            support enterprise identity platforms, and research FPGA and embedded hardware.
          </p>
          <p>
            I work as an Analyst at <strong>Deloitte USI</strong>. Say hi at{' '}
            <a href={`mailto:${me.email}`}>{me.email}</a>, or find me on{' '}
            <a href={me.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>{' '}
            and{' '}
            <a href={me.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            .
          </p>
        </section>

        <section className="section" aria-label="Quest">
          <PixelQuest />
        </section>

        <section className="section" aria-labelledby="projects-title">
          <h2 id="projects-title">
            <Folder className="h-icon" width={16} height={16} aria-hidden />
            Projects
          </h2>
          <div className="cards two">
            {featured.map((p) => (
              <article className="card pcard" key={p.name}>
                <h3>
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noreferrer">
                      {p.name}
                    </a>
                  ) : (
                    p.name
                  )}
                </h3>
                <p className="muted">{p.line}</p>
                {p.when && <p className="meta">{p.when}</p>}
                <div className="tech-row">
                  {(TECH[p.name] ?? []).map(({ label, Icon }) => (
                    <span key={label} className="ticon" role="img" aria-label={label} title={label}>
                      <Icon width={16} height={16} aria-hidden />
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="career-title">
          <h2 id="career-title">
            <Briefcase className="h-icon" width={16} height={16} aria-hidden />
            Career
          </h2>
          <div className="cards">
            {career.map((job) => (
              <article className="card" key={job.org}>
                <div className="job-head">
                  <h3>{job.org}</h3>
                  <p className="meta">{job.when}</p>
                </div>
                <p className="muted">
                  {job.role} · {job.where}
                </p>
                <ul className="points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="education-title">
          <h2 id="education-title">
            <GraduationCap className="h-icon" width={16} height={16} aria-hidden />
            Education
          </h2>
          <div className="cards">
            {education.map((e) => (
              <article className="card" key={e.school}>
                <h3>{e.school}</h3>
                <p className="meta">{e.when}</p>
                <p className="muted">{e.degree}</p>
                <p className="meta">{e.where}</p>
              </article>
            ))}
          </div>
          <h3 className="sub">
            <Award width={14} height={14} aria-hidden />
            Certifications
          </h3>
          <ul className="certs">
            {certs.map((c) => (
              <li key={c.name}>
                <a href={c.href} target="_blank" rel="noreferrer">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="github-title">
          <h2 id="github-title">
            <Github className="h-icon" width={16} height={16} aria-hidden />
            GitHub
          </h2>
          <p className="muted">
            {githubActivity.total.toLocaleString()} contributions in the last year ·{' '}
            <a href={me.github} target="_blank" rel="noreferrer">
              @{me.handle}
            </a>
          </p>
          <div className="heat" role="img" aria-label={`${githubActivity.total} contributions in the last year`}>
            {githubActivity.days.map((d) => (
              <span key={d.date} className="cell" data-level={d.level} title={d.date} />
            ))}
          </div>
        </section>

        <footer className="site-footer">
          <p>© {me.name}</p>
          <a href={`mailto:${me.email}`}>Get in touch</a>
        </footer>
      </main>


      <Cursor />
      <SideScroll />
    </>
  )
}
