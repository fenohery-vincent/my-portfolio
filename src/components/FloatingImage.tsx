import { motion } from 'motion/react'
import type { FloatingPhoto } from '../data/floatingImages'

function FloatingImage({ src, alt, position, width, rotate, distance, duration, delay }: FloatingPhoto) {
  return (
    <motion.img
      src={src}
      alt={alt}
      style={{ width }}
      className={`absolute hidden rounded-lg shadow-[0_0_40px_rgba(121,44,224,0.35)] md:block ${position}`}
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        y: [0, -distance, 0],
        rotate: [-rotate, rotate, -rotate],
      }}
      transition={{
        opacity: { duration: 1, delay },
        y: { duration, delay, repeat: Infinity, ease: 'easeInOut' },
        rotate: { duration: duration * 1.5, delay, repeat: Infinity, ease: 'easeInOut' },
      }}
    />
  )
}

export default FloatingImage
