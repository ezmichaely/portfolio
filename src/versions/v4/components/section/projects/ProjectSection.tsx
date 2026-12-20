import { projects } from '@/versions/v4/constants'
import ProjectCard from './ProjectCard'

const ProjectsSection = () => {
  return (
    <section id='projects' className="relative z-20 pb-0 pt-20">
      <div className="mx-auto max-w-screen-2xl px-4 pb-24 lg:px-8">
        <h2 className="text-center font-display text-4xl font-bold uppercase tracking-[0.12em] text-sun md:text-5xl">Projects</h2>

        <div className="mt-16 flex flex-col gap-24 lg:gap-32">
          {projects.map((project, index) => (
            <ProjectCard key={project.key} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
