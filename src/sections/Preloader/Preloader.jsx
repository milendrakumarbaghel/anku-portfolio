import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { monogramPaths } from '@/components/common/monogramPaths'
import { gsap, useGSAP } from '@/components/animations/gsap'
import './preloader.css'

const MAX_DURATION = 3200 // ms. The intro never blocks longer than this.
const ASSEMBLY = 1.35 // s. Length of the shard assembly, independent of loading.

// Six titanium shards meet in a hexagonal badge around the monogram.
const center = [100, 100]
const hexagon = Array.from({ length: 6 }, (_, index) => {
  const angle = (Math.PI / 3) * index - Math.PI / 2
  return [100 + Math.cos(angle) * 78, 100 + Math.sin(angle) * 78]
})
const shards = hexagon.map((point, index) => {
  const next = hexagon[(index + 1) % 6]
  return { points: [center, point, next].map((p) => p.join(',')).join(' '), index }
})
// Deterministic scatter positions for the shards before assembly.
const scatter = [
  [-120, -90, -50],
  [140, -110, 70],
  [170, 60, -40],
  [60, 150, 90],
  [-150, 120, -80],
  [-170, -20, 45],
]

// Real loading work: fonts, the hero portrait and, when WebGL is used, the hero scene chunk.
function useLoadingTasks(tasks) {
  const [done, setDone] = useState(0)
  useEffect(() => {
    let alive = true
    tasks.forEach((task) =>
      Promise.resolve()
        .then(task.run)
        .catch(() => {})
        .finally(() => alive && setDone((count) => count + 1)),
    )
    return () => {
      alive = false
    }
  }, [tasks])
  return done
}

export function Preloader({ tasks, onComplete }) {
  const root = useRef(null)
  const [exiting, setExiting] = useState(false)
  const done = useLoadingTasks(tasks)
  const total = tasks.length
  const assembled = useRef(false)
  const complete = useEffectEvent(() => onComplete())

  const finish = () => setExiting(true)

  const { contextSafe } = useGSAP(
    () => {
      const timeline = gsap.timeline({ onComplete: () => (assembled.current = true) })
      timeline
        .from(
          '.preloader-camera',
          { rotateX: 28, rotateY: -22, scale: 1.18, duration: ASSEMBLY + 0.4, ease: 'power3.out' },
          0,
        )
        .from(
          '.preloader-shard',
          {
            x: (index) => scatter[index][0],
            y: (index) => scatter[index][1],
            rotation: (index) => scatter[index][2],
            opacity: 0,
            duration: 0.95,
            ease: 'power4.out',
            stagger: 0.06,
          },
          0,
        )
        .fromTo(
          '.preloader-edge',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' },
          0.55,
        )
        .fromTo(
          '.preloader-mark path',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out', stagger: 0.12 },
          0.7,
        )
        .from('.preloader-meta', { opacity: 0, y: 8, duration: 0.4 }, 0.5)
    },
    { scope: root },
  )

  // Exit once both the assembly and the real loading work have finished, or at the timeout.
  useEffect(() => {
    const timeout = setTimeout(() => setExiting(true), MAX_DURATION)
    const poll = setInterval(() => {
      if (assembled.current && done >= total) setExiting(true)
    }, 80)
    return () => {
      clearTimeout(timeout)
      clearInterval(poll)
    }
  }, [done, total])

  // Any key press or pointer press skips the intro.
  useEffect(() => {
    const skip = () => setExiting(true)
    window.addEventListener('keydown', skip)
    window.addEventListener('pointerdown', skip)
    return () => {
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
    }
  }, [])

  useEffect(() => {
    if (!exiting) return
    const finishHidden = () => {
      complete()
      if (root.current) {
        const hadFocus = root.current.contains(document.activeElement)
        root.current.hidden = true
        if (hadFocus) document.getElementById('top')?.focus({ preventScroll: true })
      }
    }
    const safety = setTimeout(finishHidden, 1100)
    const leave = contextSafe(() => {
      gsap
        .timeline({
          onComplete: () => {
            clearTimeout(safety)
            finishHidden()
          },
        })
        .call(complete, null, 0.35)
        .to('.preloader-stage', { scale: 0.84, opacity: 0, duration: 0.42, ease: 'power3.in' }, 0)
        .to(
          root.current,
          { clipPath: 'inset(0 0 100% 0)', duration: 0.65, ease: 'power4.inOut' },
          0.14,
        )
    })
    leave()
    return () => clearTimeout(safety)
  }, [exiting, contextSafe])

  return (
    <div
      ref={root}
      className="preloader"
      role="status"
      aria-label="Loading portfolio"
      data-exiting={exiting}
    >
      <div className="preloader-stage">
        <div className="preloader-camera">
          <svg viewBox="0 0 200 200" className="preloader-art" aria-hidden="true">
            <defs>
              <linearGradient id="titanium-a" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3a4b5a" />
                <stop offset="0.45" stopColor="#141e28" />
                <stop offset="1" stopColor="#0a1118" />
              </linearGradient>
              <linearGradient id="titanium-b" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#25333f" />
                <stop offset="0.6" stopColor="#0d151d" />
                <stop offset="1" stopColor="#1c2a36" />
              </linearGradient>
              <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#b8fbff" />
                <stop offset="0.5" stopColor="#00d9ff" />
                <stop offset="1" stopColor="#0891b2" />
              </linearGradient>
            </defs>
            {shards.map((shard) => (
              <polygon
                key={shard.index}
                className="preloader-shard"
                points={shard.points}
                fill={shard.index % 2 ? 'url(#titanium-a)' : 'url(#titanium-b)'}
                stroke="rgb(148 163 184 / 0.18)"
                strokeWidth="0.6"
              />
            ))}
            <polygon
              className="preloader-edge"
              points={hexagon.map((p) => p.join(',')).join(' ')}
              fill="none"
              stroke="url(#edge)"
              strokeWidth="1.6"
              pathLength="1"
              strokeDasharray="1"
            />
            <g
              className="preloader-mark"
              transform="translate(64.5 78)"
              stroke="url(#edge)"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              {Object.values(monogramPaths).map((d) => (
                <path key={d} d={d} pathLength="1" strokeDasharray="1" />
              ))}
            </g>
          </svg>
        </div>
        <div className="preloader-meta">
          <p className="technical text-secondary">Ankita Rajpoot · Backend Developer</p>
          <div className="preloader-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${total ? done / total : 1})` }} />
          </div>
          <p className="technical text-muted">
            Loading assets {done}/{total}
          </p>
        </div>
      </div>
      <button type="button" className="preloader-skip technical" onClick={finish}>
        Skip intro
      </button>
    </div>
  )
}
