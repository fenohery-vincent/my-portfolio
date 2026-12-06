const highlights = [
  { value: '4', label: 'Countries lived, studied or volunteered in' },
  { value: 'Odin', label: 'The Odin Project, in progress' },
  { value: 'CS', label: 'Goal: Computer Science in the USA' },
]

function Hero() {
  return (
    <section className="relative min-h-180 overflow-hidden bg-night">
      {/* 0. Background: blurred copy of your photo fills the whole section */}
      <img
        src="/images/hero.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-3xl"
      />
      {/* Dark fade at the bottom and edges for readability */}
      <div className="absolute inset-0 bg-linear-to-b from-night/30 via-transparent to-night" />

      {/* 1. Giant word behind the photo */}
      <h2 className="absolute inset-x-0 top-6 select-none text-center font-display text-[24vw] uppercase leading-none text-lavender/30">
        Portfolio
      </h2>

      {/* 2. Your photo (sharp) */}
      {/* 2. Your photo (sharp) */}
<img
  src="/images/hero.jpg"
  alt="Portrait of Fenohery"
  className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2"
  style={{
    WebkitMaskImage: 'radial-gradient(closest-side, black 60%, transparent 100%)',
    maskImage: 'radial-gradient(closest-side, black 60%, transparent 100%)',
  }}
/>

      {/* 3. Name on the left */}
      <div className="relative z-10 flex min-h-180 flex-col justify-end p-6 md:max-w-sm">
        <p className="font-script text-5xl text-lavender">Hello, I'm</p>
        <h1 className="font-display text-7xl uppercase leading-none text-snow">Fenohery</h1>
        <p className="mt-3 text-sm uppercase tracking-widest text-violet">
          Student & Aspiring Developer
        </p>
        <p className="mt-3 text-sm text-lavender/80">
          Gap-year student from Madagascar, learning web development and working toward a
          Computer Science degree.
        </p>
      </div>

      {/* 4. Highlights on the right */}
      <div className="absolute bottom-6 right-6 z-10 hidden w-56 md:block">
        {highlights.map((item) => (
          <div key={item.value} className="mb-4 border-b border-plum pb-3">
            <p className="font-display text-3xl text-violet">{item.value}</p>
            <p className="text-xs uppercase tracking-widest text-lavender/70">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Hero
