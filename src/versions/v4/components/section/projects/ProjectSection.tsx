import { projects } from '@/versions/v4/constants'
import ProjectCard from './ProjectCard'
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
    </section>
  )
}

export default ProjectsSection
