import { projects } from '../data/projects'

function Projects() {
  return (
    <section id="projects" className="border-t border-plum px-6 py-12">
      <div className="mb-8 flex items-center gap-6">
        <h2 className="font-display text-3xl uppercase tracking-wide text-snow">
          Selected Projects
        </h2>
        <div className="h-px flex-1 bg-plum" />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="rounded-lg border border-plum bg-night-2 p-5 transition hover:border-violet"
          >
            <div className="mb-4 flex h-40 items-center justify-center rounded bg-linear-to-br from-plum to-night">
              <span className="font-display text-5xl text-violet/60">{project.id}</span>
            </div>
            <h3 className="text-lg font-semibold text-snow">{project.title}</h3>
            <p className="text-xs uppercase tracking-widest text-lavender/70">
              {project.category}
            </p>
            <p className="mt-3 text-sm text-lavender/80">{project.description}</p>
            <span className="mt-4 inline-block rounded-full border border-violet px-3 py-1 text-xs uppercase tracking-widest text-violet">
              {project.status}
            </span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
