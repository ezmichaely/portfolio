import Reveal from '@/versions/v2/components/common/motion/Reveal'

const ProjectsSection = () => {
  return (
    <section id='projects' className='py-10'>
      <Reveal className='flex flex-col items-center gap-3'>
        <h2 className='text-center font-poppins text-5xl font-bold uppercase tracking-wide text-darkBlue'>
          Projects
        </h2>
        <span aria-hidden="true" className='h-1.5 w-16 bg-sun' />
      </Reveal>
    </section>
  )
}

export default ProjectsSection
