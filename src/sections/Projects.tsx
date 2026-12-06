import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

function Projects() {
  return (
    <section id="projects" className="border-t border-plum px-6 py-12">
      <Reveal className="mb-8 flex items-center gap-6">
        <h2 className="font-display text-3xl uppercase tracking-wide text-snow">
          Selected Projects
        </h2>
        <div className="h-px flex-1 bg-plum" />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.15}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Projects
