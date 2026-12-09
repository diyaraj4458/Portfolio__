import { motion, useReducedMotion } from 'framer-motion'

/**
 * Subtle animated radial emerald aurora and architectural grid backdrop for the #060A07 canvas.
 */
export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#060A07]"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-70 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_40%,transparent_100%)]" />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 35, -20, 0],
                y: [0, -25, 20, 0],
                scale: [1, 1.07, 0.96, 1],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-44 -left-32 h-[34rem] w-[34rem] rounded-full bg-emerald-600/18 blur-[130px]"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -30, 25, 0],
                y: [0, 30, -20, 0],
                scale: [1, 0.95, 1.08, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -right-36 h-[32rem] w-[32rem] rounded-full bg-green-500/14 blur-[135px]"
      />

      <div className="absolute bottom-0 left-1/3 h-[24rem] w-[36rem] rounded-full bg-teal-600/10 blur-[140px]" />
    </div>
  )
}
