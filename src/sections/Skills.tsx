import Reveal from '../components/Reveal'
import { education, skillGroups } from '../data/education'

function Skills() {
  return (
    <section id="skills" className="grid gap-10 border-t border-plum px-6 py-12 md:grid-cols-2">
      {/* Education */}
      <Reveal direction="left">
        <h2 className="mb-6 font-display text-3xl uppercase tracking-wide text-snow">
          Education
        </h2>
        {education.map((item) => (
          <div key={item.title} className="mb-5 border-b border-plum pb-4">
            <div className="flex items-start justify-between gap-4">
              <p className="font-semibold text-snow">{item.title}</p>
              {item.period && <p className="text-sm text-violet">{item.period}</p>}
            </div>
            <p className="text-sm text-lavender/80">
              {item.school} · {item.place}
            </p>
          </div>
        ))}
      </Reveal>

      {/* Skills */}
      <Reveal direction="right">
        <h2 className="mb-6 font-display text-3xl uppercase tracking-wide text-snow">
          Skills
        </h2>
        {skillGroups.map((group) => (
          <div key={group.label} className="mb-5">
            <p className="mb-2 text-xs uppercase tracking-widest text-violet">{group.label}</p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-plum px-3 py-1 text-xs uppercase tracking-widest text-lavender"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  )
}

export default Skills
