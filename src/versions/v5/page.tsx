import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { contactEmail, frontEnd, backEnd, projects, socialLinks } from '@/versions/v4/constants'

const stack = [
  { label: 'Frontend', items: frontEnd },
  { label: 'Backend', items: backEnd },
]

const Home = () => (
  <main className="min-h-screen bg-void text-lightWhite font-poppins">
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <header>
        <h1 className="font-display text-4xl sm:text-6xl font-bold leading-tight">
          EZ Michael <span className="text-sun">Yucor</span>
        </h1>
        <p className="mt-4 text-lg text-lightWhite/80 max-w-prose">
          Web developer in the Philippines. I build clear, fast interfaces with TypeScript,
          React and Next.js.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a href={`mailto:${contactEmail}`}
            className="bg-sun px-5 py-2.5 font-display font-bold text-void hover:bg-cyan transition-colors">
            Email me
          </a>
          <Link href="/pdf/EZ_MICHAEL_YUCOR_CV.pdf" download
            className="border border-lightWhite/40 px-5 py-2.5 font-display font-bold hover:border-sun hover:text-sun transition-colors">
            Resume
          </Link>
          <Link href="/v4" className="inline-flex items-center gap-1 text-cyan hover:text-sun">
            See the 3D version (v4) <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/versions" className="text-lightWhite/60 hover:text-sun">
            All versions
          </Link>
        </div>
      </header>

      <section className="mt-20" aria-labelledby="work">
        <h2 id="work" className="font-display text-2xl font-bold">Work</h2>
        <ul className="mt-6 divide-y divide-lightWhite/10 border-y border-lightWhite/10">
          {projects.map((p) => (
            <li key={p.key} className="py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-display text-lg font-bold">{p.name}</h3>
                <span className="text-sm text-lightWhite/60">{p.stack.join(' · ')}</span>
              </div>
              <p className="mt-1 text-lightWhite/80">{p.desc}</p>
              <p className="mt-2 flex gap-4 text-sm">
                {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-sun hover:underline">Live</a>}
                {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-cyan hover:underline">Source</a>}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="stack">
        <h2 id="stack" className="font-display text-2xl font-bold">Stack</h2>
        {stack.map((g) => (
          <div key={g.label} className="mt-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">{g.label}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {g.items.map((i) => (
                <li key={i.title}
                  className="border border-lightWhite/15 bg-moon/40 px-2.5 py-1 font-mono text-xs text-lightWhite/80 transition-colors hover:border-sun/60 hover:text-sun">
                  {i.title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <footer className="mt-20 flex gap-5 border-t border-lightWhite/10 pt-6 text-sm text-lightWhite/70">
        {socialLinks.filter((s) => s.title !== 'gmail').map((s) => (
          <a key={s.title} href={s.path} target="_blank" rel="noopener noreferrer" className="hover:text-sun capitalize">{s.title}</a>
        ))}
      </footer>
    </div>
  </main>
)

export default Home
