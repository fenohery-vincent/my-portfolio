import { useRef } from 'react'
import type { MouseEvent } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import type { Project } from '../data/projects'

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLElement>(null)

  // Scroll: the picture slides inside its frame as the card passes
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  // Mouse: the card tilts toward the mouse
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const rotateX = useSpring(tiltX, { stiffness: 150, damping: 20 })
  const rotateY = useSpring(tiltY, { stiffness: 150, damping: 20 })

  function handleMove(event: MouseEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - box.left) / box.width - 0.5
    const py = (event.clientY - box.top) / box.height - 0.5
    tiltY.set(px * 12)
    tiltX.set(-py * 12)
  }

  function handleLeave() {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="rounded-lg border border-plum bg-night-2 p-5 transition-colors hover:border-violet"
    >
      <div className="relative mb-4 h-40 overflow-hidden rounded bg-linear-to-br from-plum to-night">
        {project.image ? (
          <motion.img
            src={project.image}
            alt={project.title}
            style={{ y: imageY }}
            className="absolute inset-x-0 -top-[15%] h-[130%] w-full object-cover"
          />
        ) : (
          <span className="flex h-full items-center justify-center font-display text-5xl text-violet/60">
            {project.id}
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-snow">{project.title}</h3>
      <p className="text-xs uppercase tracking-widest text-lavender/70">{project.category}</p>
      <p className="mt-3 text-sm text-lavender/80">{project.description}</p>
      <span className="mt-4 inline-block rounded-full border border-violet px-3 py-1 text-xs uppercase tracking-widest text-violet">
        {project.status}
      </span>
    </motion.article>
  )
}

export default ProjectCard
