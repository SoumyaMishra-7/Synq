import { motion, useReducedMotion } from 'framer-motion';

const blobs = [
  { className: 'top-20 left-[8%] h-40 w-40 bg-sky-500/15', x: [0, 24, -12, 0], y: [0, -20, 10, 0] },
  { className: 'top-64 right-[10%] h-56 w-56 bg-indigo-500/12', x: [0, -30, 10, 0], y: [0, 18, -12, 0] },
  { className: 'bottom-24 left-1/3 h-52 w-52 bg-cyan-400/10', x: [0, 16, -8, 0], y: [0, 14, -14, 0] },
];

export default function AnimatedBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid bg-[size:22px_22px] opacity-30" />
      {blobs.map((blob) => (
        <motion.div
          key={blob.className}
          className={`absolute rounded-full blur-3xl ${blob.className}`}
          animate={
            reduceMotion
              ? undefined
              : {
                  x: blob.x,
                  y: blob.y,
                }
          }
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
