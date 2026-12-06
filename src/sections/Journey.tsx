import Reveal from '../components/Reveal'
import FloatingImage from '../components/FloatingImage'
import { floatingPhotos } from '../data/floatingImages'
import { journey } from '../data/journey'

function Journey() {
  return (
    <section id="journey" className="relative overflow-hidden border-t border-plum px-6 py-12">
      {floatingPhotos.map((photo) => (
        <FloatingImage key={photo.src} {...photo} />
      ))}

      <Reveal className="mb-8 flex items-center gap-6">
        <h2 className="font-display text-3xl uppercase tracking-wide text-snow">My Journey</h2>
        <div className="h-px flex-1 bg-plum" />
      </Reveal>

      <ol className="border-l border-plum">
        {journey.map((step, index) => (
          <li key={step.title} className="relative mb-8 pl-8">
            <span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-violet bg-night text-xs text-violet">
              {index + 1}
            </span>
            <Reveal direction={index % 2 === 0 ? 'left' : 'right'}>
              <p className="font-semibold text-snow">{step.title}</p>
              <p className="text-xs uppercase tracking-widest text-violet">
                {step.place}
                {step.period && ` · ${step.period}`}
              </p>
              <p className="mt-1 text-sm text-lavender/80">{step.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Journey
