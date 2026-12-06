import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import type { FloatingPhoto } from '../data/floatingImages'

function FloatingImage({ src, alt, position, width, rotate, distance, duration, delay, depth }: FloatingPhoto) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const x = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const y = useSpring(mouseY, { stiffness: 60, damping: 20 })

  useEffect(() => {
    function handleMove(event: MouseEvent) {
      mouseX.set((event.clientX / window.innerWidth - 0.5) * depth)
      mouseY.set((event.clientY / window.innerHeight - 0.5) * depth)
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [depth, mouseX, mouseY])

  return (
    <motion.div style={{ x, y }} className={`absolute hidden md:block ${position}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ width }}
        className="rounded-lg shadow-[0_0_40px_rgba(121,44,224,0.35)]"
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
    </motion.div>
  )
}

export default FloatingImage
