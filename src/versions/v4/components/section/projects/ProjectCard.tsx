import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProjectProps } from '@/versions/v4/types'
import { buttonVariants } from '@/versions/v4/components/ui/button'
import { Badge } from '@/versions/v4/components/ui/badge'
import { cn } from '@/versions/v4/lib/twMerge'

const GitHubIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
)

interface ProjectCardProps {
  project: ProjectProps,
  index: number,
}

const actionCls = 'px-6 py-3 uppercase tracking-widest'

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const reversed = index % 2 === 1

  return (
    <article className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={cn('relative lg:col-span-7', reversed && 'lg:order-2')}>
        <div className="clip-corner relative z-10 overflow-hidden border border-cyan/40 bg-void p-2 shadow-[0_18px_50px_-18px_rgba(0,240,255,.35),0_0_0_1px_rgba(255,43,214,.15)]">
          {project.img ? (
            <Image src={project.img} alt={`${project.name} screenshot`}
              className="aspect-video h-auto w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              placeholder="blur"
              sizes="(min-width: 1024px) 58vw, 100vw" />
          ) : (
            <div className="aspect-video w-full space-y-1.5 overflow-hidden bg-void p-6 font-mono text-sm text-lightWhite/90 lg:p-8 lg:text-base"
              role="img" aria-label={`${project.name} repository summary`}>
              <p><span className="mr-2 text-sun">$</span> git clone ezmichaely/{project.repo}</p>
              <p><span className="mr-2 text-sun">$</span> cat stack.txt</p>
              {project.stack.map((t) => <p key={t} className="text-cyan">{t}</p>)}
              <p><span className="mr-2 text-sun">$</span> <i className="inline-block h-5 w-2.5 animate-blink bg-sun align-middle motion-reduce:animate-none" /></p>
            </div>
          )}
        </div>
      </div>

      <div className="relative flex flex-col items-start lg:col-span-5">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-cyan">{project.category}</p>
        <h3 className="mt-2 font-display text-3xl font-bold text-lightWhite lg:text-4xl">{project.name}</h3>
        <p className="mt-5 max-w-[58ch] border border-cyan/30 bg-moon/70 px-5 py-4 text-base leading-relaxed text-lightWhite/85 backdrop-blur-sm lg:text-lg">{project.desc}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} tech stack`}>
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge className="clip-corner-sm rounded-none border-sun/40 bg-void px-3 py-1.5 font-mono font-bold uppercase tracking-widest text-sun">{tech}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-4">
          {project.url &&
            <Link href={project.url} target="_blank" rel="noopener noreferrer"
              className={cn(buttonVariants(), actionCls)}>
              Live Site <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          }
          {project.github &&
            <Link href={project.github} target="_blank" rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'outline' }), actionCls)}>
              <GitHubIcon /> Source
            </Link>
          }
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
