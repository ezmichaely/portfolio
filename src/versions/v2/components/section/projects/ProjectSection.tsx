import ProjectCard from '@/versions/v2/components/section/projects/ProjectCard'
import Reveal from '@/versions/v2/components/common/motion/Reveal'
import { Stagger, StaggerItem } from '@/versions/v2/components/common/motion/Stagger'
import { projectsData } from '@/versions/v2/constants'

const ProjectsSection = () => {
  return (
    <section id='projects' className='w-full py-16 sm:py-20'>
      <div className='mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8'>
        <Reveal className='flex flex-col items-center gap-3'>
          <h2 className='text-center font-poppins text-4xl font-bold uppercase tracking-wide text-darkBlue sm:text-5xl'>
            Projects
          </h2>
          <span aria-hidden='true' className='h-1.5 w-16 bg-sun' />
          <p className='mx-auto mt-2 max-w-2xl text-center text-base font-light leading-relaxed text-moon/80 sm:text-lg'>
            Things I&apos;ve built and shipped &mdash; from client landing pages to full
            management systems.
          </p>
        </Reveal>

        <Stagger
          className='mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:gap-8'
          stagger={0.08}
          amount={0.05}
        >
          {projectsData.map((project) => (
            <StaggerItem key={project.key ?? project.name} className='h-full'>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export default ProjectsSection
