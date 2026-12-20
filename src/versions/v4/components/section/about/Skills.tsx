import { backEnd, frontEnd, toolsTech } from "@/versions/v4/constants"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/versions/v4/components/ui/tabs"

const categories = [
  { id: "frontend", label: "Frontend", items: frontEnd },
  { id: "backend", label: "Backend", items: backEnd },
  { id: "tools", label: "Tools", items: toolsTech },
]

const total = categories.reduce((n, c) => n + c.items.length, 0)
const allTech = categories.flatMap((c) => c.items.map((i) => i.title))
const pad = (n: number) => String(n).padStart(2, "0")

const Skills = () => (
  <div className="mx-auto w-full max-w-screen-2xl px-4 lg:px-8">
    <div className="relative mx-auto w-full max-w-5xl border border-cyan/25 bg-void/60 px-4 py-6 backdrop-blur-sm before:pointer-events-none before:absolute before:-left-px before:-top-px before:h-7 before:w-7 before:border-l-2 before:border-t-2 before:border-sun before:content-[''] after:pointer-events-none after:absolute after:-bottom-px after:-right-px after:h-7 after:w-7 after:border-b-2 after:border-r-2 after:border-cyan after:content-[''] sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-lightWhite/10 pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-cyan">{"// loadout"}</p>
          <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.1em] text-lightWhite sm:text-3xl">
            Skills <span className="text-sun">&amp;</span> Technologies
          </h3>
        </div>
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-darkWhite">
          <span className="inline-block h-2 w-2 animate-stack-pulse rounded-full bg-sun motion-reduce:animate-none" aria-hidden="true" />
          {pad(total)} modules · {pad(categories.length)} classes
        </p>
      </div>

      <Tabs defaultValue="frontend" className="mt-5">
        <TabsList
          className="grid h-auto w-full grid-cols-3 gap-px rounded-none border border-cyan/20 bg-cyan/10 p-0 font-display font-bold tracking-wider"
          aria-label="Skill categories">
          {categories.map((c, i) => (
            <TabsTrigger
              key={c.id}
              value={c.id}
              className="group relative flex h-auto items-center justify-center gap-2 rounded-none border-0 bg-void/90 px-2 py-3 font-display text-[11px] uppercase tracking-[0.18em] text-darkWhite transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-sun after:transition-transform after:duration-300 after:content-[''] hover:text-lightWhite data-[state=active]:bg-void data-[state=active]:text-sun data-[state=active]:shadow-none data-[state=active]:after:scale-x-100 sm:text-xs">
              <span className="hidden font-mono text-[9px] tracking-widest text-cyan/60 xs:inline" aria-hidden="true">{pad(i + 1)}</span>
              <span>{c.label}</span>
              <span className="font-mono text-[9px] tracking-widest text-darkWhite/60 group-data-[state=active]:text-sun/80">{pad(c.items.length)}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((c) => (
          <TabsContent key={c.id} value={c.id} className="mt-0 min-h-[230px] outline-none">
            <div className="grid grid-cols-3 gap-2 py-5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
              {c.items.map((item, i) => (
                <div
                  key={item.title}
                  className="group relative flex animate-stack-in flex-col items-center justify-center gap-2 border border-cyan/15 bg-moon/40 px-2 py-4 transition-all duration-300 [clip-path:polygon(0_8px,8px_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] after:pointer-events-none after:absolute after:inset-0 after:-translate-y-full after:bg-[linear-gradient(180deg,transparent,rgba(0,240,255,0.16),transparent)] after:opacity-0 after:content-[''] hover:-translate-y-0.5 hover:border-sun/70 hover:bg-moon/80 hover:shadow-[0_0_18px_-6px_rgba(0,240,255,0.5)] hover:after:animate-stack-scan hover:after:opacity-100 motion-reduce:animate-none motion-reduce:after:hidden"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <span className="absolute left-1.5 top-1 font-mono text-[9px] leading-none tracking-widest text-darkWhite/50 transition-colors group-hover:text-sun" aria-hidden="true">{pad(i + 1)}</span>
                  <div className="flex h-10 w-10 items-center justify-center transition-transform duration-300 group-hover:scale-110">{item.icon}</div>
                  <p className="w-full break-words text-center font-mono text-[10px] uppercase leading-tight tracking-[0.12em] text-lightWhite/80 transition-colors group-hover:text-lightWhite">{item.title}</p>
                </div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div
        className="group/ticker relative mt-1 overflow-hidden border-t border-lightWhite/10 pt-3 [-webkit-mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
        aria-hidden="true">
        <div className="flex w-max animate-stack-ticker font-mono text-[10px] uppercase tracking-[0.25em] text-darkWhite/60 group-hover/ticker:[animation-play-state:paused] motion-reduce:animate-none">
          {[...allTech, ...allTech].map((tech, i) => (
            <span key={`${tech}-${i}`} className="pr-6 after:pl-6 after:text-cyan/40 after:content-['//']">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  </div>
)

export default Skills
