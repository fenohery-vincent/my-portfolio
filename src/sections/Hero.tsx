import { motion } from 'motion/react'
import Reveal from '../components/Reveal'

const highlights = [
  { value: '4', label: 'Countries lived, studied or volunteered in' },
  { value: 'Odin', label: 'The Odin Project, in progress' },
  { value: 'CS', label: 'Goal: Computer Science in the USA' },
]

function Hero() {
  return (
    <section id="home" className="relative min-h-180 overflow-hidden bg-night">
      {/* 0. Background: blurred copy of your photo */}
      <img
        src="/images/hero.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-3xl"
      />
      <div className="absolute inset-0 bg-linear-to-b from-night/30 via-transparent to-night" />

      {/* 1. Giant word slides in from the left */}
      <motion.h2
        className="absolute inset-x-0 top-6 select-none text-center font-display text-[24vw] uppercase leading-none text-lavender/30"
        initial={{ opacity: 0, x: -300 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        Portfolio
      </motion.h2>

      {/* 2. Your photo fades and grows in */}
      <motion.img
        src="/images/hero.jpg"
        alt="Portrait of Fenohery"
        className="absolute bottom-0 left-1/2 h-[75%] -translate-x-1/2 md:h-[92%]"
        style={{
          WebkitMaskImage: 'radial-gradient(closest-side, black 60%, transparent 100%)',
          maskImage: 'radial-gradient(closest-side, black 60%, transparent 100%)',
        }}
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />

      {/* 3. Name on the left */}
      <div className="relative z-10 flex min-h-180 flex-col justify-end bg-linear-to-t from-night/90 via-night/40 to-transparent p-6 md:max-w-sm md:bg-none">
        <Reveal direction="left">
          <p className="font-script text-5xl text-lavender">Hello, I'm</p>
          <h1 className="font-display text-7xl uppercase leading-none text-snow">Adin</h1>
          <p className="mt-3 text-sm uppercase tracking-widest text-violet">
            Student & Aspiring Developer
          </p>
          <p className="mt-3 text-sm text-lavender/80">
            Gap-year student from Madagascar, learning software development and working toward a
            Computer Science degree.
          </p>
        </Reveal>
      </div>

      {/* 4. Highlights on the right */}
      <div className="absolute bottom-6 right-6 z-10 hidden w-56 md:block">
        {highlights.map((item, index) => (
          <Reveal
            key={item.value}
            direction="right"
            delay={index * 0.15}
            className="mb-4 border-b border-plum pb-3"
          >
            <p className="font-display text-3xl text-violet">{item.value}</p>
            <p className="text-xs uppercase tracking-widest text-lavender/70">{item.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Hero
