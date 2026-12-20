import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { ProjectProps } from '@/versions/v2/types'
import { Badge } from '@/versions/v2/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/versions/v2/components/ui/card'
import { cn } from '@/versions/v2/lib/utils'

const actionCls =
  'inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlue focus-visible:ring-offset-2 focus-visible:ring-offset-lightWhite'

const ProjectCard = ({ project }: { project: ProjectProps }) => {
  return (
    <Card className='group flex h-full flex-col overflow-hidden rounded-none border-2 border-darkBlue/20 bg-lightWhite transition-all duration-300 hover:-translate-y-1 hover:border-darkBlue hover:shadow-[8px_8px_0_0_#FCEE0A] focus-within:-translate-y-1 focus-within:border-darkBlue focus-within:shadow-[8px_8px_0_0_#FCEE0A]'>
      <div className='relative aspect-video overflow-hidden border-b-2 border-darkBlue/20 bg-moon'>
        <Image src={project.img} alt={`${project.name} screenshot`} fill
          sizes='(min-width: 768px) 50vw, 100vw'
          className='object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]' />
      </div>

      <CardHeader className='space-y-2 pb-3'>
        <p className='text-xs font-bold uppercase tracking-[0.2em] text-lightBlue'>{project.category}</p>
        <CardTitle className='font-robotoSlab text-2xl font-bold text-darkBlue'>{project.name}</CardTitle>
      </CardHeader>

      <CardContent className='flex flex-1 flex-col gap-4'>
        <p className='text-sm leading-relaxed text-moon/80'>{project.desc}</p>

        <ul className='flex flex-wrap gap-1.5' aria-label={`${project.name} tech stack`}>
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge className='rounded-full border border-darkBlue/30 bg-transparent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-darkBlue'>
                {tech}
              </Badge>
            </li>
          ))}
        </ul>

        {(project.url || project.github) && (
          <div className='mt-auto flex flex-wrap gap-2 pt-1'>
            {project.url && (
              <Link href={project.url} target='_blank' rel='noopener noreferrer'
                className={cn(actionCls, 'bg-darkBlue text-sun hover:bg-lightBlue')}>
                Live Site <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            )}
            {project.github && (
              <Link href={project.github} target='_blank' rel='noopener noreferrer'
                className={cn(actionCls, 'border border-darkBlue text-darkBlue hover:bg-darkBlue hover:text-sun')}>
                <Code2 size={14} aria-hidden="true" /> Source
              </Link>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default ProjectCard
