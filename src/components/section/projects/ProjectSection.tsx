import { projects } from '@/constants'
import ProjectCard from './ProjectCard'
import DesignGallery from './DesignGallery'
import style from './project.module.css'

const ProjectsSection = () => {
  return (
    <section id='projects' className={style.container}>
      <div className={style.content}>
        <h2 className={style.title}>Projects</h2>

        <div className={style.list}>
          {projects.map((project, index) => (
            <ProjectCard key={project.key} project={project} index={index} />
          ))}
        </div>
      </div>

      <DesignGallery />
    </section>
  )
}

export default ProjectsSection
