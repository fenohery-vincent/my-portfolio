import Reveal from '../components/Reveal'
import { contact } from '../data/contact'

const linkClass = 'border-b border-plum py-3 text-lavender hover:text-snow'

function Contact() {
  return (
    <section id="contact" className="border-t border-plum px-6 py-12">
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal direction="left">
          <h2 className="font-display text-4xl uppercase leading-tight text-snow">
            Let's work together
          </h2>
          <p className="mt-4 max-w-md text-sm text-lavender/80">
            I am a student and beginner developer. I am open to student opportunities,
            internships, entry-level digital work, volunteering, and collaborations.
          </p>
        </Reveal>

        <Reveal direction="right" className="flex flex-col text-sm">
          <a className={linkClass} href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <a className={linkClass} href={contact.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className={linkClass} href={contact.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <p className="py-3 text-lavender">{contact.location}</p>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
