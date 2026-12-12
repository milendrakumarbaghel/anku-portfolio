import { Terminal } from 'lucide-react'

const technologies = ['React', 'Vite', 'Tailwind', 'Three.js', 'GSAP']

export default function App() {
  return (
    <main className="foundation flex min-h-svh flex-col items-center justify-center px-4 py-[min(6svh,3rem)] text-center">
      <div className="monogram" aria-hidden="true">
        AR.
      </div>

      <h1 className="mt-[min(4svh,2rem)] text-[clamp(2.2rem,10.5vw,4.75rem)] leading-tight font-semibold tracking-[-0.025em]">
        Ankita Rajpoot
      </h1>
      <p className="mt-2 text-base text-slate-300 sm:text-xl">
        Backend Developer <span className="text-muted">—</span>{' '}
        <span className="text-accent">PHP &amp; Laravel</span>
      </p>

      <p className="mt-[min(6svh,3rem)] flex items-center gap-2 text-sm text-muted sm:text-base">
        <Terminal aria-hidden="true" size={18} />
        Portfolio development environment
      </p>
      <p className="mt-4 inline-flex items-center gap-3 rounded-full border border-accent/20 bg-surface/70 px-5 py-2.5 font-mono text-xs text-accent sm:text-sm">
        <span className="size-1.5 rounded-full bg-accent shadow-[0_0_9px_#00d9ff]" />
        Phase 01 — Foundation Ready
      </p>

      <ul
        aria-label="Development stack"
        className="mt-[min(6svh,3rem)] flex flex-wrap justify-center gap-y-2 font-mono text-xs text-muted sm:text-sm"
      >
        {technologies.map((name) => (
          <li key={name} className="px-[2vw] not-first:border-l not-first:border-muted/25 sm:px-5">
            {name}
          </li>
        ))}
      </ul>
    </main>
  )
}
