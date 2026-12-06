import Reveal from '../components/Reveal'
import { about } from '../data/about'

function About() {
  return (
    <section id="about" className="grid gap-10 border-t border-plum px-6 py-12 md:grid-cols-2">
      <Reveal direction="left">
        <h2 className="font-display text-4xl uppercase leading-tight text-snow">
          {about.title}
        </h2>
      </Reveal>
      <Reveal direction="right">
        {about.paragraphs.map((text) => (
          <p key={text} className="mb-4 text-sm text-lavender/80">
            {text}
          </p>
        ))}
      </Reveal>
    </section>
  )
}

export default About
